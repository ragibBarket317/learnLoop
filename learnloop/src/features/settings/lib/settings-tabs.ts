export type SettingsTab = "profile" | "notifications" | "claude" | "cloudinary" | "security";

export const SETTINGS_TABS: { value: SettingsTab; label: string }[] = [
  { value: "profile", label: "Profile" },
  { value: "notifications", label: "Notifications" },
  { value: "claude", label: "Claude" },
  { value: "cloudinary", label: "Cloudinary" },
  { value: "security", label: "Security" },
];

// Links like /settings#your-why point at a section, so they open the tab that holds it.
const TAB_OF_SECTION: Record<string, SettingsTab> = {
  "your-why": "profile",
  email: "notifications",
  "teaching-style": "claude",
};

/** Picks the tab from the URL hash ("#claude" or "#your-why"); the first tab when it matches nothing. */
export function getTabFromHash(hash: string): SettingsTab {
  const name = hash.replace("#", "");
  const tab = SETTINGS_TABS.find((item) => item.value === name);
  if (tab) return tab.value;
  return TAB_OF_SECTION[name] ?? "profile";
}
