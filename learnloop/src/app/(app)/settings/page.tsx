import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { SettingsTabs } from "@/features/settings/components/settings-tabs";
import { ClaudeTab } from "@/features/settings/components/tabs/claude-tab";
import { CloudinaryTab } from "@/features/settings/components/tabs/cloudinary-tab";
import { NotificationsTab } from "@/features/settings/components/tabs/notifications-tab";
import { ProfileTab } from "@/features/settings/components/tabs/profile-tab";
import { SecurityTab } from "@/features/settings/components/tabs/security-tab";
import { getCurrentUser } from "@/features/user/queries";
import { getEnv } from "@/server/config/env";

export const metadata: Metadata = {
  title: "সেটিংস",
};

export default async function SettingsPage() {
  const user = await getCurrentUser();
  const env = getEnv();

  return (
    <>
      <PageHeader title="সেটিংস ⚙️" />
      <SettingsTabs>
        <ProfileTab user={user} />
        <NotificationsTab user={user} hasAppEmailDefault={Boolean(env.RESEND_API_KEY)} />
        <ClaudeTab user={user} connectorUrl={`${env.APP_URL}/api/mcp`} />
        <CloudinaryTab user={user} />
        <SecurityTab />
      </SettingsTabs>
    </>
  );
}
