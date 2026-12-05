import { api } from "@/lib/api-client";
import type { User } from "@/features/user/types";
import type { UpdateProfileInput } from "./schemas";

export function updateProfile(input: UpdateProfileInput) {
  return api<{ user: User }>("/me", { method: "PATCH", body: input });
}

export function changePassword(currentPassword: string, newPassword: string) {
  return api("/me/password", { method: "POST", body: { currentPassword, newPassword } });
}

export function createClaudeToken() {
  return api<{ token: string }>("/me/mcp-token", { method: "POST" });
}

export function disconnectClaude() {
  return api("/me/mcp-token", { method: "DELETE" });
}

export function logoutEverywhere() {
  return api("/auth/logout-all", { method: "POST" });
}
