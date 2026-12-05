import { loginSchema } from "@/features/auth/schemas";
import { publicRoute, readJson } from "@/server/http/api-handler";
import { authResponse } from "@/server/http/auth-response";
import { login } from "@/server/services/auth.service";

export const POST = publicRoute(async (request) => {
  const input = loginSchema.parse(await readJson(request));
  const { user, tokens } = await login(input);

  return authResponse(request, user, tokens);
});
