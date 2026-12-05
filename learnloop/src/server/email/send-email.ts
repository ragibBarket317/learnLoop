import "server-only";

import { Resend } from "resend";

import { getEnv } from "../config/env";

type EmailMessage = {
  to: string;
  subject: string;
  html: string;
};

let resend: Resend | null = null;

function getResend(apiKey: string) {
  resend ??= new Resend(apiKey);
  return resend;
}

/** Sends an email with Resend. Without RESEND_API_KEY (local development) it only logs the email. */
export async function sendEmail({ to, subject, html }: EmailMessage) {
  const { RESEND_API_KEY, EMAIL_FROM } = getEnv();

  if (!RESEND_API_KEY) {
    console.info(`[email] To: ${to} | ${subject}\n${html}`);
    return true;
  }

  const { error } = await getResend(RESEND_API_KEY).emails.send({
    from: EMAIL_FROM,
    to,
    subject,
    html,
  });

  if (error) {
    console.error("[email] Failed to send", error);
    return false;
  }

  return true;
}
