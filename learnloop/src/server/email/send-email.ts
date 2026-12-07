import "server-only";

import { Resend } from "resend";

import { getEnv } from "../config/env";
import { decryptSecret } from "../crypto/secret-box";
import type { UserDocument } from "../models/user.model";

type EmailContent = {
  subject: string;
  html: string;
};

type Sender = {
  apiKey: string;
  from: string;
};

export type SendEmailResult = { ok: true } | { ok: false; error: string };

/** The Resend key the user saved in Settings wins. Without one, the app's RESEND_API_KEY is used. */
function getSender(user: UserDocument): Sender | null {
  const env = getEnv();
  const storedKey = user.resend?.apiKeyEncrypted;
  const userApiKey = storedKey ? decryptSecret(storedKey) : null;

  if (userApiKey) {
    return { apiKey: userApiKey, from: user.resend?.from || env.EMAIL_FROM };
  }
  if (env.RESEND_API_KEY) {
    return { apiKey: env.RESEND_API_KEY, from: env.EMAIL_FROM };
  }
  return null;
}

/** Sends an email to the user. With no Resend key at all (local development) it only logs the email. */
export async function sendEmail(user: UserDocument, { subject, html }: EmailContent): Promise<SendEmailResult> {
  const sender = getSender(user);

  if (!sender) {
    console.info(`[email] To: ${user.email} | ${subject}\n${html}`);
    return { ok: true };
  }

  const resend = new Resend(sender.apiKey);
  const { error } = await resend.emails.send({
    from: sender.from,
    to: user.email,
    subject,
    html,
  });

  if (error) {
    console.error("[email] Failed to send", error);
    return { ok: false, error: error.message };
  }

  return { ok: true };
}
