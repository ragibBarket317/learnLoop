"use client";

import { useSyncExternalStore } from "react";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getTabFromHash, SETTINGS_TABS } from "../lib/settings-tabs";

type SettingsTabsProps = {
  children: React.ReactNode;
};

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/** The open tab lives in the URL hash, so links and the back button open the right tab. */
export function SettingsTabs({ children }: SettingsTabsProps) {
  const hash = useSyncExternalStore(
    subscribeToHash,
    () => window.location.hash,
    () => "",
  );

  return (
    <Tabs value={getTabFromHash(hash)} onValueChange={(value) => (window.location.hash = value)}>
      <TabsList className="max-w-full justify-start overflow-x-auto">
        {SETTINGS_TABS.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {children}
    </Tabs>
  );
}
