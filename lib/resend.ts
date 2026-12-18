import { Resend } from "resend";

let resendClient: Resend | undefined;

/** Lazily created so `next build` does not require RESEND_API_KEY at import time. */
export function getResend(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not set");
  }
  resendClient ??= new Resend(apiKey);
  return resendClient;
}

export const emailSender = `Yalography <${process.env.EMAIL_SENDER ?? "hello@yalography.com"}>`;