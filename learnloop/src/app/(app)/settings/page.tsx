import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { ClaudeConnectionForm } from "@/features/settings/components/claude-connection-form";
import { CloudinaryForm } from "@/features/settings/components/cloudinary-form";
import { DailyGoalForm } from "@/features/settings/components/daily-goal-form";
import { NotificationPreferencesForm } from "@/features/settings/components/notification-preferences-form";
import { ProfileForm } from "@/features/settings/components/profile-form";
import { SecurityForm } from "@/features/settings/components/security-form";
import { SettingsSection } from "@/features/settings/components/settings-section";
import { getCurrentUser } from "@/features/user/queries";
import { getEnv } from "@/server/config/env";

export const metadata: Metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const user = await getCurrentUser();

  return (
    <>
      <PageHeader title="Settings" />
      <SettingsSection title="Profile" description="Your name, email and the timezone used for streaks and reminders.">
        <ProfileForm name={user.name} email={user.email} timezone={user.timezone} />
      </SettingsSection>
      <SettingsSection title="Daily goal" description="How many lessons count as a learning day.">
        <DailyGoalForm dailyGoal={user.dailyGoal} />
      </SettingsSection>
      <SettingsSection title="Notifications" description="Choose which reminders you get.">
        <NotificationPreferencesForm preferences={user.notifications} />
      </SettingsSection>
      <SettingsSection
        title="Connect Claude"
        description="Let Claude teach your next lesson and tick it off here."
      >
        <ClaudeConnectionForm
          connectorUrl={`${getEnv().APP_URL}/api/mcp`}
          isConnected={user.claudeConnected}
        />
      </SettingsSection>
      <SettingsSection
        title="Cloudinary"
        description="Your own Cloudinary account stores the PDFs of your books. The secret is saved encrypted."
      >
        <CloudinaryForm
          connected={user.cloudinary.connected}
          cloudName={user.cloudinary.cloudName}
          apiKeyHint={user.cloudinary.apiKeyHint}
        />
      </SettingsSection>
      <SettingsSection title="Password and security" description="Keep your account safe.">
        <SecurityForm />
      </SettingsSection>
    </>
  );
}
