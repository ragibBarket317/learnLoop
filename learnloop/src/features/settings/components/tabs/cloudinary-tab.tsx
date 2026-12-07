import { TabsContent } from "@/components/ui/tabs";
import type { User } from "@/features/user/types";
import { CloudinaryForm } from "../cloudinary-form";
import { SettingsSection } from "../settings-section";

type CloudinaryTabProps = {
  user: User;
};

export function CloudinaryTab({ user }: CloudinaryTabProps) {
  return (
    <TabsContent value="cloudinary" className="mt-6">
      <SettingsSection
        title="Cloudinary"
        description="তোমার বইয়ের PDF থাকে তোমার নিজের Cloudinary অ্যাকাউন্টে। Secret টা এনক্রিপ্ট করে রাখা হয়।"
      >
        <CloudinaryForm
          connected={user.cloudinary.connected}
          cloudName={user.cloudinary.cloudName}
          apiKeyHint={user.cloudinary.apiKeyHint}
        />
      </SettingsSection>
    </TabsContent>
  );
}
