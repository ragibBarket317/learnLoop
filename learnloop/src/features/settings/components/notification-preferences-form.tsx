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
        description="At 9 PM if you haven't finished a lesson that day."
        checked={values.dailyReminder}
        onCheckedChange={(checked) => updateValue("dailyReminder", checked)}
      />
      <PreferenceSwitch
        id="pref-deadline"
        label="Deadline alerts"
        description="When a module is due in 2 days or its deadline has passed."
        checked={values.deadlineAlerts}
        onCheckedChange={(checked) => updateValue("deadlineAlerts", checked)}
      />
      <PreferenceSwitch
        id="pref-weekly"
        label="Weekly report"
        description="A summary of your week, every Friday morning."
        checked={values.weeklyReport}
        onCheckedChange={(checked) => updateValue("weeklyReport", checked)}
      />
      <PreferenceSwitch
        id="pref-email"
        label="Send by email"
        description="Off means you'll only see notifications inside the app."
        checked={values.emailEnabled}
        onCheckedChange={(checked) => updateValue("emailEnabled", checked)}
      />
      <Button
        onClick={() => save(() => updateProfile({ notifications: values }), "Notification settings saved")}
        className="mt-3 self-end"
        disabled={isSaving}
      >
        {isSaving ? "Saving" : "Save settings"}
      </Button>
    </div>
  );
}
