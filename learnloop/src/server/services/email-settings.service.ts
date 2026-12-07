import "server-only";

import type { ResendSettingsInput } from "@/features/settings/schemas";
import { encryptSecret } from "../crypto/secret-box";
import { sendEmail } from "../email/send-email";
import { testEmail } from "../email/templates";
import { badRequest } from "../http/app-error";
import type { UserDocument } from "../models/user.model";

const KEY_HINT_LENGTH = 4;

export async function saveResendSettings(user: UserDocument, input: ResendSettingsInput) {
  user.resend = {
    apiKeyEncrypted: encryptSecret(input.apiKey),
    apiKeyHint: input.apiKey.slice(-KEY_HINT_LENGTH),
    from: input.from,
  };
  await user.save();
}

export async function removeResendSettings(user: UserDocument) {
  user.resend = { apiKeyEncrypted: null, apiKeyHint: null, from: null };
  await user.save();
}

/** Sends a real email with the saved key, so the user sees right away if Resend accepts it. */
export async function sendTestEmail(user: UserDocument) {
  if (!user.resend?.apiKeyEncrypted) {
    throw badRequest("আগে Resend API key সেভ করো, তারপর টেস্ট করো।");
  }

  const result = await sendEmail(user, testEmail(user.name));
  if (!result.ok) {
    throw badRequest(`Resend ইমেইলটা পাঠাতে পারেনি 😕 ${result.error}`);
  }
}
