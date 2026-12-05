import { signupSchema } from "@/features/auth/schemas";
import { publicRoute, readJson } from "@/server/http/api-handler";
import { authResponse } from "@/server/http/auth-response";
import { signup } from "@/server/services/auth.service";

export const POST = publicRoute(async (request) => {
  const input = signupSchema.parse(await readJson(request));
  const { user, tokens } = await signup(input);

  return authResponse(request, user, tokens, 201);
});
