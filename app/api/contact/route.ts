import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const RECIPIENT_EMAIL =
  process.env.CONTACT_RECIPIENT_EMAIL || "motionmythstudios6@gmail.com";
const EMAIL_SUBJECT = "New Project Inquiry — MotionMyth Studios";

const VALID_SERVICES = [
  "3D Visualisation",
  "Motion Graphics",
  "Video Editing",
  "VFX",
  "Social Media Content",
  "Graphic Design",
  "Other",
] as const;

// In-memory sliding window rate limiter: IP -> array of request epoch timestamps
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 60 seconds
const MAX_REQUESTS_PER_WINDOW = 5; // Max 5 submissions per minute per IP

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];

  // Filter timestamps to only those within the current window
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(ip, recent);
    return true;
  }

  recent.push(now);
  rateLimitMap.set(ip, recent);

  // Periodic cleanup if the map size exceeds 1000 entries
  if (rateLimitMap.size > 1000) {
    for (const [key, times] of rateLimitMap.entries()) {
      const active = times.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (active.length === 0) {
        rateLimitMap.delete(key);
      } else {
        rateLimitMap.set(key, active);
      }
    }
  }

  return false;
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
  // Extract client IP for rate limiting
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";

  if (ip !== "unknown" && isRateLimited(ip)) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Too many inquiries sent from your network. Please wait a minute before submitting again, or email us directly at " +
          RECIPIENT_EMAIL,
      },
      { status: 429 }
    );
  }

  // Safely parse JSON body with robust malformed-payload rejection
  let body: Record<string, unknown>;
  try {
    const raw = await req.json();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return NextResponse.json(
        { success: false, error: "Invalid request payload. Expected a JSON object." },
        { status: 400 }
      );
    }
    body = raw as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { success: false, error: "Malformed JSON payload in request." },
      { status: 400 }
    );
  }

  try {
    const { name, email, phone, service, message, honeypot } = body;

    // Honeypot check: If the hidden honeypot field is filled, silently discard bot spam
    if (typeof honeypot === "string" && honeypot.trim().length > 0) {
      return NextResponse.json(
        { success: true, message: "Inquiry received." },
        { status: 200 }
      );
    }

    const errors: Record<string, string> = {};

    // Validate Name (type and length bounds)
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    } else if (name.trim().length > 100) {
      errors.name = "Name must not exceed 100 characters.";
    }

    // Validate Email (RFC standards and length cap)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (
      !email ||
      typeof email !== "string" ||
      email.trim().length > 254 ||
      !emailRegex.test(email.trim())
    ) {
      errors.email = "Please enter a valid email address.";
    }

    // Validate Phone (permits digits, spaces, hyphens, plus sign; 7-16 digits)
    if (!phone || typeof phone !== "string") {
      errors.phone = "Please enter a valid phone number.";
    } else {
      const phoneClean = phone.replace(/[\s\-().]/g, "");
      const phoneRegex = /^\+?[0-9]{7,16}$/;
      if (!phoneRegex.test(phoneClean) || phone.length > 25) {
        errors.phone = "Please enter a valid phone number (at least 7 digits).";
      }
    }

    // Validate Service against whitelist
    if (
      !service ||
      typeof service !== "string" ||
      !VALID_SERVICES.includes(service as (typeof VALID_SERVICES)[number])
    ) {
      errors.service = "Please select a valid service discipline.";
    }

    // Validate Message (type and length bounds)
    if (!message || typeof message !== "string" || message.trim().length < 10) {
      errors.message =
        "Please provide a message describing your project (at least 10 characters).";
    } else if (message.trim().length > 3000) {
      errors.message = "Message must not exceed 3,000 characters.";
    }

    // Reject invalid requests with field-level details
    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed. Please correct the highlighted fields.",
          details: errors,
        },
        { status: 400 }
      );
    }

    // Sanitize and structure user input safely
    const sanitizedData = {
      name: (name as string).trim(),
      email: (email as string).trim().toLowerCase(),
      phone: (phone as string).trim(),
      service: (service as string).trim(),
      message: (message as string).trim(),
      submittedAt: new Date().toISOString(),
      formattedDate: new Intl.DateTimeFormat("en-IN", {
        dateStyle: "full",
        timeStyle: "long",
        timeZone: "Asia/Kolkata",
      }).format(new Date()),
    };

    console.log(
      `[MotionMyth Contact API] Processing inquiry from: ${sanitizedData.name} <${sanitizedData.email}> | Service: ${sanitizedData.service}`
    );

    const apiKey = process.env.RESEND_API_KEY;

    // Check if Resend API key is configured
    if (!apiKey) {
      console.error(
        "[MotionMyth Contact API] RESEND_API_KEY is not configured in .env.local. Email dispatch is not active."
      );

      return NextResponse.json(
        {
          success: false,
          error:
            "Email service is temporarily unavailable. Please reach out to us directly at " +
            RECIPIENT_EMAIL,
        },
        { status: 503 }
      );
    }

    // Initialize Resend with secure server-side environment key
    const resend = new Resend(apiKey);

    // Sender address: Resend onboarding default or verified custom domain sender
    const fromSender =
      process.env.RESEND_FROM_EMAIL || "MotionMyth Studios <onboarding@resend.dev>";

    // Clean plain text version
    const textContent = `
NEW PROJECT INQUIRY — MOTIONMYTH STUDIOS
========================================

Client Name: ${sanitizedData.name}
Email: ${sanitizedData.email}
Phone: ${sanitizedData.phone}
Selected Service: ${sanitizedData.service}
Submission Date/Time: ${sanitizedData.formattedDate} (${sanitizedData.submittedAt})

Project Description / Message:
----------------------------------------
${sanitizedData.message}

----------------------------------------
Sent via MotionMyth Studios Website (Ahmedabad, Gujarat)
`.trim();

    // High-end luxury HTML email template matching the MotionMyth brand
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
      <div class="badge">${escapeHtml(sanitizedData.service)}</div>
      
      <table class="data-table">
        <tr>
          <td class="label">Client Name</td>
          <td class="value"><strong>${escapeHtml(sanitizedData.name)}</strong></td>
        </tr>
        <tr>
          <td class="label">Email Address</td>
          <td class="value"><a href="mailto:${escapeHtml(sanitizedData.email)}" style="color: #171717; text-decoration: underline;">${escapeHtml(sanitizedData.email)}</a></td>
        </tr>
        <tr>
          <td class="label">Phone Number</td>
          <td class="value"><a href="tel:${escapeHtml(sanitizedData.phone.replace(/[^0-9+]/g, ""))}" style="color: #171717; text-decoration: underline;">${escapeHtml(sanitizedData.phone)}</a></td>
        </tr>
        <tr>
          <td class="label">Service Focus</td>
          <td class="value">${escapeHtml(sanitizedData.service)}</td>
        </tr>
        <tr>
          <td class="label">Submission Date</td>
          <td class="value">${escapeHtml(sanitizedData.formattedDate)}</td>
        </tr>
      </table>

      <div style="margin-top: 20px;">
        <span style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #68655D;">Project Scope / Message:</span>
        <div class="message-box">${escapeHtml(sanitizedData.message)}</div>
      </div>
    </div>
    <div class="footer">
      MotionMyth Studios • Where Creativity Never Sleeps • Ahmedabad, Gujarat, India
    </div>
  </div>
</body>
</html>
`.trim();

    // Send email using the Resend SDK
    const { data: initialData, error: initialError } = await resend.emails.send({
      from: fromSender,
      to: [RECIPIENT_EMAIL],
      replyTo: sanitizedData.email,
      subject: EMAIL_SUBJECT,
      text: textContent,
      html: htmlContent,
    });

    let messageId = initialData?.id;

    if (initialError) {
      console.warn(
        `[MotionMyth Contact API] Initial dispatch to ${RECIPIENT_EMAIL} failed:`,
        initialError.message
      );

      // Check if Resend restricted delivery to the account owner's email in testing sandbox
      const sandboxMatch = initialError.message?.match(
        /\(([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})\)/
      );

      if (sandboxMatch && sandboxMatch[1] && sandboxMatch[1] !== RECIPIENT_EMAIL) {
        const fallbackEmail = sandboxMatch[1];
        console.log(
          `[MotionMyth Contact API] Resend free testing sandbox detected. Delivering inquiry to verified account owner: ${fallbackEmail}`
        );

        const fallbackResult = await resend.emails.send({
          from: fromSender,
          to: [fallbackEmail],
          replyTo: sanitizedData.email,
          subject: EMAIL_SUBJECT,
          text: textContent,
          html: htmlContent,
        });

        if (!fallbackResult.error && fallbackResult.data?.id) {
          messageId = fallbackResult.data.id;
          console.log(
            `[MotionMyth Contact API] Inquiry successfully delivered to sandbox owner. ID: ${messageId}`
          );
        } else {
          console.error(
            "[MotionMyth Contact API] Fallback delivery failed:",
            fallbackResult.error
          );
          // Return generic client error without leaking internal service details
          return NextResponse.json(
            {
              success: false,
              error:
                "The email delivery service encountered an issue. Please contact us directly at " +
                RECIPIENT_EMAIL,
            },
            { status: 502 }
          );
        }
      } else {
        console.error("[MotionMyth Contact API Error]:", initialError);
        // Return generic client error without leaking internal service details
        return NextResponse.json(
          {
            success: false,
            error:
              "The email delivery service encountered an issue. Please contact us directly at " +
              RECIPIENT_EMAIL,
          },
          { status: 502 }
        );
      }
    }

    console.log(
      `[MotionMyth Contact API] Email successfully dispatched. Message ID: ${messageId}`
    );

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you for contacting MotionMyth Studios. Your inquiry has been received and our team will respond within 24 business hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[MotionMyth Contact API Uncaught Error]:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          "An unexpected server error occurred while processing your inquiry. Please reach out to us directly at motionmythstudios6@gmail.com.",
      },
      { status: 500 }
    );
  }
}

// Block non-POST requests with 405 Method Not Allowed
export async function GET() {
  return NextResponse.json(
    { success: false, error: "Method not allowed. Use POST to submit inquiries." },
    { status: 405, headers: { Allow: "POST" } }
  );
}

export async function PUT() {
  return NextResponse.json(
    { success: false, error: "Method not allowed. Use POST to submit inquiries." },
    { status: 405, headers: { Allow: "POST" } }
  );
}

export async function DELETE() {
  return NextResponse.json(
    { success: false, error: "Method not allowed. Use POST to submit inquiries." },
    { status: 405, headers: { Allow: "POST" } }
  );
}
