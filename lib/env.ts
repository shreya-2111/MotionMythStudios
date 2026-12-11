/**
 * Server-side environment variable reader and validator.
 * Import only from server Route Handlers or Server Components.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ContactServerEnv {
  resendApiKey: string | null;
  recipientEmail: string;
  fromEmail: string;
  allowedOrigins: string[];
}

export function getContactServerEnv(): ContactServerEnv {
  const rawApiKey = process.env.RESEND_API_KEY?.trim() || null;
  const rawRecipient = process.env.CONTACT_RECIPIENT_EMAIL?.trim();
  const recipientEmail =
    rawRecipient && EMAIL_PATTERN.test(rawRecipient)
      ? rawRecipient
      : "motionmythstudios6@gmail.com";

  const rawFrom = process.env.RESEND_FROM_EMAIL?.trim();
  const fromEmail =
    rawFrom && !/[\r\n]/.test(rawFrom)
      ? rawFrom
      : "MotionMyth Studios <onboarding@resend.dev>";

  const rawAllowed = process.env.ALLOWED_ORIGINS?.trim() || "";
  const allowedOrigins = rawAllowed
    .split(",")
    .map((origin) => origin.trim().toLowerCase())
    .filter(Boolean);

  return {
    resendApiKey: rawApiKey,
    recipientEmail,
    fromEmail,
    allowedOrigins,
  };
}
