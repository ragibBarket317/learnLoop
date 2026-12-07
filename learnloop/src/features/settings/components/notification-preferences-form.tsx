"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { NotificationPreferences } from "@/features/user/types";
import { updateProfile } from "../api";
import { useSave } from "../hooks/use-save";
import { PreferenceSwitch } from "./preference-switch";

type NotificationPreferencesFormProps = {
  preferences: NotificationPreferences;
};

export function NotificationPreferencesForm({ preferences }: NotificationPreferencesFormProps) {
  const [values, setValues] = useState(preferences);
  const { save, isSaving } = useSave();

  function updateValue(key: keyof NotificationPreferences, checked: boolean) {
    setValues((current) => ({ ...current, [key]: checked }));
  }

  return (
    <div className="flex flex-col gap-1">
      <PreferenceSwitch
        id="pref-daily"
        label="Daily reminder"
        description="রাত ৮টায়, যদি সেদিন লেসন না হয়ে থাকে। কোনো দিন মিস হলে বাংলায় ফিরে আসার মেসেজ।"
        checked={values.dailyReminder}
        onCheckedChange={(checked) => updateValue("dailyReminder", checked)}
      />
      <PreferenceSwitch
        id="pref-deadline"
        label="Deadline alerts"
        description="মডিউলের ডেডলাইন ২ দিনের মধ্যে হলে, বা পার হয়ে গেলে।"
        checked={values.deadlineAlerts}
        onCheckedChange={(checked) => updateValue("deadlineAlerts", checked)}
      />
      <PreferenceSwitch
        id="pref-weekly"
        label="Weekly report"
        description="প্রতি শুক্রবার সকালে সপ্তাহের হিসাব।"
        checked={values.weeklyReport}
        onCheckedChange={(checked) => updateValue("weeklyReport", checked)}
      />
      <PreferenceSwitch
        id="pref-email"
        label="Send by email"
        description="বন্ধ রাখলে নোটিফিকেশন শুধু অ্যাপের ভেতরে দেখবে।"
        checked={values.emailEnabled}
        onCheckedChange={(checked) => updateValue("emailEnabled", checked)}
      />
      <Button
        onClick={() => save(() => updateProfile({ notifications: values }), "নোটিফিকেশন সেটিংস সেভ হলো 🔔")}
        className="mt-3 self-end"
        disabled={isSaving}
      >
        {isSaving ? "Saving" : "Save settings"}
      </Button>
    </div>
  );
}
