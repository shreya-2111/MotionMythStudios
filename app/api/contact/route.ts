import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { getContactServerEnv } from "@/lib/env";
import { siteConfig } from "@/lib/site";

const EMAIL_SUBJECT = "New Project Inquiry — MotionMyth Studios";
const MAX_PAYLOAD_BYTES = 16 * 1024; // 16 KB cap for contact form JSON

const VALID_SERVICES = [
  "3D Visualisation",
  "Motion Graphics",
  "Video Editing",
  "VFX",
  "Social Media Content",
  "Graphic Design",
  "Other",
] as const;

// Dual sliding-window rate limiter: client IP -> array of request epoch timestamps
const rateLimitMap = new Map<string, number[]>();
const BURST_WINDOW_MS = 60 * 1000; // 60 seconds
const MAX_BURST_REQUESTS = 5; // Max 5 submissions per minute per client
const SUSTAINED_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_SUSTAINED_REQUESTS = 20; // Max 20 submissions per hour per client
const MAX_UNKNOWN_SUSTAINED_REQUESTS = 100; // Shared hourly ceiling for unidentifiable proxies

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
};

function jsonNoStore(
  body: Record<string, unknown>,
  init?: { status?: number; headers?: Record<string, string> }
) {
  return NextResponse.json(body, {
    status: init?.status ?? 200,
    headers: {
      ...NO_STORE_HEADERS,
      ...(init?.headers ?? {}),
    },
  });
}

function getClientIp(req: NextRequest): string {
  const vercelForwarded = req.headers.get("x-vercel-forwarded-for");
  if (vercelForwarded) {
    const parts = vercelForwarded.split(",").map((s) => s.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }

  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded.split(",").map((s) => s.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }

  return "unknown-client";
}

function isRateLimited(ip: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];
  const hourly = timestamps.filter((t) => now - t < SUSTAINED_WINDOW_MS);
  const burst = hourly.filter((t) => now - t < BURST_WINDOW_MS);
  const sustainedCap =
    ip === "unknown-client" ? MAX_UNKNOWN_SUSTAINED_REQUESTS : MAX_SUSTAINED_REQUESTS;

  if (burst.length >= MAX_BURST_REQUESTS) {
    rateLimitMap.set(ip, hourly);
    const oldestBurst = burst[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((BURST_WINDOW_MS - (now - oldestBurst)) / 1000)
    );
    return { limited: true, retryAfterSec };
  }

  if (hourly.length >= sustainedCap) {
    rateLimitMap.set(ip, hourly);
    const oldestHourly = hourly[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((SUSTAINED_WINDOW_MS - (now - oldestHourly)) / 1000)
    );
    return { limited: true, retryAfterSec };
  }

  hourly.push(now);
  rateLimitMap.set(ip, hourly);

  if (rateLimitMap.size > 1000) {
    for (const [key, times] of rateLimitMap.entries()) {
      const active = times.filter((t) => now - t < SUSTAINED_WINDOW_MS);
      if (active.length === 0) {
        rateLimitMap.delete(key);
      } else {
        rateLimitMap.set(key, active);
      }
    }
  }

  return { limited: false, retryAfterSec: 0 };
}

function isHostAllowed(
  urlValue: string,
  req: NextRequest,
  extraAllowedOrigins: string[]
): boolean {
  try {
    const parsed = new URL(urlValue);
    const candidateHost = parsed.host.toLowerCase();
    const requestHost = (
      req.headers.get("x-forwarded-host") ||
      req.headers.get("host") ||
      ""
    )
      .split(",")[0]
      .trim()
      .toLowerCase();

    if (requestHost && candidateHost === requestHost) {
      return true;
    }

    const siteHost = new URL(siteConfig.url).host.toLowerCase();
    if (candidateHost === siteHost || candidateHost === `www.${siteHost}`) {
      return true;
    }

    return extraAllowedOrigins.includes(parsed.origin.toLowerCase());
  } catch {
    return false;
  }
}

function isAllowedOrigin(req: NextRequest, extraAllowedOrigins: string[]): boolean {
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") {
    return false;
  }

  const originHeader = req.headers.get("origin");
  if (originHeader) {
    return isHostAllowed(originHeader, req, extraAllowedOrigins);
  }

  const refererHeader = req.headers.get("referer");
  if (refererHeader) {
    return isHostAllowed(refererHeader, req, extraAllowedOrigins);
  }

  // Non-browser / same-origin requests omitting both Origin and Referer when not marked cross-site
  return true;
}

function sanitizeSingleLine(str: string): string {
  // Strip ASCII control characters, CR/LF, and zero-width bidi overrides
  return str
    .replace(/[\u0000-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeMessage(str: string): string {
  return str
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, "")
    .trim();
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(req: NextRequest) {
  const env = getContactServerEnv();

  // 1. CSRF / Origin Verification
  if (!isAllowedOrigin(req, env.allowedOrigins)) {
    return jsonNoStore(
      { success: false, error: "Forbidden request origin." },
      { status: 403 }
    );
  }

  // 2. Enforce JSON Content-Type
  const contentType = req.headers.get("content-type")?.toLowerCase() || "";
  if (!contentType.includes("application/json")) {
    return jsonNoStore(
      { success: false, error: "Unsupported media type. Expected application/json." },
      { status: 415 }
    );
  }

  // 3. Enforce sliding-window rate limit for every client (including missing IP headers)
  const ip = getClientIp(req);
  const rateState = isRateLimited(ip);
  if (rateState.limited) {
    return jsonNoStore(
      {
        success: false,
        error:
          "Too many inquiries sent from your network. Please wait a minute before submitting again, or email us directly at " +
          siteConfig.contact.email,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateState.retryAfterSec) },
      }
    );
  }

  // 4. Enforce payload byte limit before JSON parsing
  const contentLengthHeader = req.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredBytes = Number(contentLengthHeader);
    if (Number.isFinite(declaredBytes) && declaredBytes > MAX_PAYLOAD_BYTES) {
      return jsonNoStore(
        { success: false, error: "Request payload too large." },
        { status: 413 }
      );
    }
  }

  let body: Record<string, unknown>;
  try {
    const rawText = await req.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_PAYLOAD_BYTES) {
      return jsonNoStore(
        { success: false, error: "Request payload too large." },
        { status: 413 }
      );
    }

    const raw = JSON.parse(rawText);
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return jsonNoStore(
        { success: false, error: "Invalid request payload. Expected a JSON object." },
        { status: 400 }
      );
    }
    body = raw as Record<string, unknown>;
  } catch {
    return jsonNoStore(
      { success: false, error: "Malformed JSON payload in request." },
      { status: 400 }
    );
  }

  try {
    const { name, email, phone, service, message, honeypot } = body;

    // 5. Honeypot check: Silently discard bot spam
    if (typeof honeypot === "string" && honeypot.trim().length > 0) {
      return jsonNoStore(
        { success: true, message: "Inquiry received." },
        { status: 200 }
      );
    }

    const cleanName = typeof name === "string" ? sanitizeSingleLine(name) : "";
    const cleanEmail =
      typeof email === "string" ? sanitizeSingleLine(email).toLowerCase() : "";
    const cleanPhone = typeof phone === "string" ? sanitizeSingleLine(phone) : "";
    const cleanService = typeof service === "string" ? sanitizeSingleLine(service) : "";
    const cleanMessage = typeof message === "string" ? sanitizeMessage(message) : "";

    const errors: Record<string, string> = {};

    if (cleanName.length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    } else if (cleanName.length > 100) {
      errors.name = "Name must not exceed 100 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || cleanEmail.length > 254 || !emailRegex.test(cleanEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!cleanPhone) {
      errors.phone = "Please enter a valid phone number.";
    } else {
      const phoneClean = cleanPhone.replace(/[\s\-().]/g, "");
      const phoneRegex = /^\+?[0-9]{7,16}$/;
      if (!phoneRegex.test(phoneClean) || cleanPhone.length > 25) {
        errors.phone = "Please enter a valid phone number (at least 7 digits).";
      }
    }

    if (
      !cleanService ||
      !VALID_SERVICES.includes(cleanService as (typeof VALID_SERVICES)[number])
    ) {
      errors.service = "Please select a valid service discipline.";
    }

    if (cleanMessage.length < 10) {
      errors.message =
        "Please provide a message describing your project (at least 10 characters).";
    } else if (cleanMessage.length > 3000) {
      errors.message = "Message must not exceed 3,000 characters.";
    }

    if (Object.keys(errors).length > 0) {
      return jsonNoStore(
        {
          success: false,
          error: "Validation failed. Please correct the highlighted fields.",
          details: errors,
        },
        { status: 400 }
      );
    }

    const submittedAt = new Date();
    const formattedDate = new Intl.DateTimeFormat("en-IN", {
      dateStyle: "full",
      timeStyle: "long",
      timeZone: "Asia/Kolkata",
    }).format(submittedAt);

    if (!env.resendApiKey) {
      console.error("[Contact API] Email provider credentials missing.");
      return jsonNoStore(
        {
          success: false,
          error:
            "Email service is temporarily unavailable. Please reach out to us directly at " +
            siteConfig.contact.email,
        },
        { status: 503 }
      );
    }

    const resend = new Resend(env.resendApiKey);

    const textContent = `
NEW PROJECT INQUIRY — MOTIONMYTH STUDIOS
========================================

Client Name: ${cleanName}
Email: ${cleanEmail}
Phone: ${cleanPhone}
Selected Service: ${cleanService}
Submission Date/Time: ${formattedDate} (${submittedAt.toISOString()})

Project Description / Message:
----------------------------------------
${cleanMessage}

----------------------------------------
Sent via MotionMyth Studios Website (Ahmedabad, Gujarat)
`.trim();

    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${EMAIL_SUBJECT}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #FAF9F6; color: #171717; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #E6E1D7; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(23, 23, 23, 0.04); }
    .header { background-color: #171717; color: #FAF9F6; padding: 28px 32px; border-bottom: 3px solid #C7A55A; }
    .header h1 { margin: 0 0 6px 0; font-size: 20px; font-weight: 800; letter-spacing: -0.02em; }
    .header p { margin: 0; font-size: 11px; text-transform: uppercase; letter-spacing: 0.2em; color: #C7A55A; font-family: monospace; }
    .content { padding: 32px; }
    .badge { display: inline-block; padding: 6px 14px; background-color: #F3F0E8; border: 1px solid #E6E1D7; border-radius: 999px; font-size: 12px; font-weight: 700; color: #C7A55A; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 24px; }
    .data-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
    .data-table td { padding: 10px 0; border-bottom: 1px solid #E6E1D7; font-size: 14px; vertical-align: top; }
    .data-table td.label { width: 140px; font-weight: 600; color: #68655D; text-transform: uppercase; font-size: 11px; letter-spacing: 0.08em; }
    .data-table td.value { color: #171717; font-weight: 500; }
    .message-box { background-color: #FAF9F6; border: 1px solid #E6E1D7; border-left: 3px solid #C7A55A; border-radius: 8px; padding: 18px 20px; font-size: 14px; line-height: 1.6; color: #171717; white-space: pre-wrap; margin-top: 8px; }
    .footer { background-color: #F3F0E8; border-top: 1px solid #E6E1D7; padding: 18px 32px; font-size: 11px; color: #68655D; text-align: center; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>MotionMyth Studios</h1>
      <p>New Client Project Inquiry</p>
    </div>
    <div class="content">
      <div class="badge">${escapeHtml(cleanService)}</div>
      
      <table class="data-table">
        <tr>
          <td class="label">Client Name</td>
          <td class="value"><strong>${escapeHtml(cleanName)}</strong></td>
        </tr>
        <tr>
          <td class="label">Email Address</td>
          <td class="value"><a href="mailto:${escapeHtml(cleanEmail)}" style="color: #171717; text-decoration: underline;">${escapeHtml(cleanEmail)}</a></td>
        </tr>
        <tr>
          <td class="label">Phone Number</td>
          <td class="value"><a href="tel:${escapeHtml(cleanPhone.replace(/[^0-9+]/g, ""))}" style="color: #171717; text-decoration: underline;">${escapeHtml(cleanPhone)}</a></td>
        </tr>
        <tr>
          <td class="label">Service Focus</td>
          <td class="value">${escapeHtml(cleanService)}</td>
        </tr>
        <tr>
          <td class="label">Submission Date</td>
          <td class="value">${escapeHtml(formattedDate)}</td>
        </tr>
      </table>

      <div style="margin-top: 20px;">
        <span style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #68655D;">Project Scope / Message:</span>
        <div class="message-box">${escapeHtml(cleanMessage)}</div>
      </div>
    </div>
    <div class="footer">
      MotionMyth Studios • Where Creativity Never Sleeps • Ahmedabad, Gujarat, India
    </div>
  </div>
</body>
</html>
`.trim();

    const { data, error } = await resend.emails.send({
      from: env.fromEmail,
      to: [env.recipientEmail],
      replyTo: cleanEmail,
      subject: EMAIL_SUBJECT,
      text: textContent,
      html: htmlContent,
    });

    if (error || !data?.id) {
      console.error("[Contact API] Upstream email dispatch failed.", {
        service: cleanService,
        errorName: error?.name ?? "unknown",
      });
      return jsonNoStore(
        {
          success: false,
          error:
            "The email delivery service encountered an issue. Please contact us directly at " +
            siteConfig.contact.email,
        },
        { status: 502 }
      );
    }

    console.info("[Contact API] Inquiry dispatched.", {
      service: cleanService,
      messageId: data.id,
    });

    return jsonNoStore(
      {
        success: true,
        message:
          "Thank you for contacting MotionMyth Studios. Your inquiry has been received and our team will respond within 24 business hours.",
      },
      { status: 200 }
    );
  } catch {
    console.error("[Contact API] Unhandled request processing failure.");
    return jsonNoStore(
      {
        success: false,
        error:
          "An unexpected server error occurred while processing your inquiry. Please reach out to us directly at " +
          siteConfig.contact.email,
      },
      { status: 500 }
    );
  }
}

function methodNotAllowed() {
  return jsonNoStore(
    { success: false, error: "Method not allowed. Use POST to submit inquiries." },
    { status: 405, headers: { Allow: "POST" } }
  );
}

export async function GET() {
  return methodNotAllowed();
}

export async function PUT() {
  return methodNotAllowed();
}

export async function PATCH() {
  return methodNotAllowed();
}

export async function DELETE() {
  return methodNotAllowed();
}

export async function OPTIONS() {
  return methodNotAllowed();
}
