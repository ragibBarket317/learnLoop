import { api } from "@/lib/api-client";
import type { User } from "@/features/user/types";
import type { LoginInput, SignupInput } from "./schemas";

export function login(input: LoginInput) {
  return api<{ user: User }>("/auth/login", { method: "POST", body: input });
}

export function signup(input: SignupInput) {
  return api<{ user: User }>("/auth/signup", { method: "POST", body: input });
}

export function logout() {
  return api("/auth/logout", { method: "POST" });
}

export function requestPasswordReset(email: string) {
  return api("/auth/forgot-password", { method: "POST", body: { email } });
}

export function resetPassword(token: string, password: string) {
  return api("/auth/reset-password", { method: "POST", body: { token, password } });
}
