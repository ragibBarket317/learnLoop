import { changePasswordSchema } from "@/features/auth/schemas";
import { authRoute, readJson } from "@/server/http/api-handler";
import { authResponse } from "@/server/http/auth-response";
import { changePassword } from "@/server/services/auth.service";

// Changing the password logs out other devices, so this device gets new tokens.
export const POST = authRoute(async (request, { user }) => {
  const { currentPassword, newPassword } = changePasswordSchema.parse(await readJson(request));
  const tokens = await changePassword(user, currentPassword, newPassword);

  return authResponse(request, user, tokens);
});
