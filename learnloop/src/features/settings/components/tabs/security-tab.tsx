import { TabsContent } from "@/components/ui/tabs";
import { SecurityForm } from "../security-form";
import { SettingsSection } from "../settings-section";

export function SecurityTab() {
  return (
    <TabsContent value="security" className="mt-6">
      <SettingsSection title="পাসওয়ার্ড আর নিরাপত্তা" description="অ্যাকাউন্টটা তালা মেরে রাখো 🔐">
        <SecurityForm />
      </SettingsSection>
    </TabsContent>
  );
}
