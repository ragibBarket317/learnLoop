import { api } from "@/lib/api-client";
import type { User } from "@/features/user/types";
import type { CloudinaryCredentialsInput, ResendSettingsInput, UpdateProfileInput } from "./schemas";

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

export function saveCloudinary(input: CloudinaryCredentialsInput) {
  return api("/me/cloudinary", { method: "POST", body: input });
}

export function testCloudinary() {
  return api("/me/cloudinary/test", { method: "POST" });
}

export function removeCloudinary() {
  return api("/me/cloudinary", { method: "DELETE" });
}

export function logoutEverywhere() {
  return api("/auth/logout-all", { method: "POST" });
}

export function saveResendSettings(input: ResendSettingsInput) {
  return api("/me/email", { method: "POST", body: input });
}

export function sendTestEmail() {
  return api("/me/email/test", { method: "POST" });
}

export function removeResendSettings() {
  return api("/me/email", { method: "DELETE" });
}
