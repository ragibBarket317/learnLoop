"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { getErrorMessage } from "@/lib/api-client";

/**
 * Runs a save request, shows a toast and refreshes the page data.
 * Usage: const { save, isSaving } = useSave(); save(() => updateProfile(...), "Profile saved");
 * Pass { refresh: false } when the screen shows something that a refresh would wipe, like a new token.
 */
export function useSave() {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);

  async function save(request: () => Promise<unknown>, successMessage: string, options = { refresh: true }) {
    setIsSaving(true);

    try {
      await request();
      toast.success(successMessage);
      if (options.refresh) router.refresh();
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error));
      return false;
    } finally {
      setIsSaving(false);
    }
  }

  return { save, isSaving };
}
