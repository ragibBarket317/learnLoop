"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { updateProfile } from "../api";
import { TIMEZONES } from "../constants";
import { useSave } from "../hooks/use-save";

type ProfileFormProps = {
  name: string;
  email: string;
  timezone: string;
};

function getTimezoneOptions(current: string) {
  const isListed = TIMEZONES.some((zone) => zone.value === current);
  return isListed ? TIMEZONES : [{ value: current, label: current }, ...TIMEZONES];
}

export function ProfileForm(props: ProfileFormProps) {
  const [name, setName] = useState(props.name);
  const [email, setEmail] = useState(props.email);
  const [timezone, setTimezone] = useState(props.timezone);
  const { save, isSaving } = useSave();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    save(() => updateProfile({ name, email, timezone }), "প্রোফাইল সেভ হলো ✅");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="profile-name">Name</Label>
        <Input id="profile-name" value={name} onChange={(event) => setName(event.target.value)} required />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="profile-email">Email</Label>
        <Input
          id="profile-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="profile-timezone">Timezone</Label>
        <Select value={timezone} onValueChange={setTimezone}>
          <SelectTrigger id="profile-timezone">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {getTimezoneOptions(props.timezone).map((zone) => (
              <SelectItem key={zone.value} value={zone.value}>
                {zone.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Button type="submit" className="self-end" disabled={isSaving}>
        {isSaving ? "Saving" : "Save profile"}
      </Button>
    </form>
  );
}
