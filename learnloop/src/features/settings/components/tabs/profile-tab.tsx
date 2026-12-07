import { TabsContent } from "@/components/ui/tabs";
import type { User } from "@/features/user/types";
import { DailyGoalForm } from "../daily-goal-form";
import { MotivationForm } from "../motivation-form";
import { ProfileForm } from "../profile-form";
import { SettingsSection } from "../settings-section";

type ProfileTabProps = {
  user: User;
};

export function ProfileTab({ user }: ProfileTabProps) {
  return (
    <TabsContent value="profile" className="mt-6">
      <SettingsSection title="প্রোফাইল" description="তোমার নাম, ইমেইল আর টাইমজোন। স্ট্রিক আর রিমাইন্ডার এই টাইমজোন ধরেই চলে।">
        <ProfileForm name={user.name} email={user.email} timezone={user.timezone} />
      </SettingsSection>
      <SettingsSection title="দৈনিক টার্গেট" description="কয়টা লেসন করলে দিনটা শেখার দিন হিসেবে গোনা হবে।">
        <DailyGoalForm dailyGoal={user.dailyGoal} />
      </SettingsSection>
      <SettingsSection
        id="your-why"
        title="তোমার কারণ"
        description="নিজের ভাষায় একটা কারণ। অলস দিনে এটাই মনে করিয়ে দেবে কেন শুরু করেছিলে।"
      >
        <MotivationForm motivation={user.motivation} />
      </SettingsSection>
    </TabsContent>
  );
}
