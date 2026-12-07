import { TabsContent } from "@/components/ui/tabs";
import type { User } from "@/features/user/types";
import { ClaudeConnectionForm } from "../claude-connection-form";
import { SettingsSection } from "../settings-section";
import { TeachingStyleForm } from "../teaching-style-form";

type ClaudeTabProps = {
  user: User;
  connectorUrl: string;
};

export function ClaudeTab({ user, connectorUrl }: ClaudeTabProps) {
  return (
    <TabsContent value="claude" className="mt-6">
      <SettingsSection
        title="Claude জুড়ে দাও"
        description="Claude তোমার পরের লেসন পড়াবে, তারপর এখানে নিজেই টিক দিয়ে দেবে।"
      >
        <ClaudeConnectionForm connectorUrl={connectorUrl} isConnected={user.claudeConnected} />
      </SettingsSection>
      <SettingsSection
        id="teaching-style"
        title="Claude কীভাবে পড়াবে"
        description="তোমার পছন্দের পড়ার স্টাইল একবার লিখে রাখো: ভাষা, গতি, উদাহরণ, কুইজ। প্রতিটা চ্যাটে আর নতুন করে বলতে হবে না।"
      >
        <TeachingStyleForm teachingStyle={user.teachingStyle} />
      </SettingsSection>
    </TabsContent>
  );
}
