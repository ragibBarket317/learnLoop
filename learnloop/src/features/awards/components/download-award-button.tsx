"use client";

import { useState } from "react";
import { toPng } from "html-to-image";
import { DownloadIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

type DownloadAwardButtonProps = {
  targetRef: React.RefObject<HTMLDivElement | null>;
  fileName: string;
  variant?: "default" | "outline" | "ghost";
};

export function DownloadAwardButton({
  targetRef,
  fileName,
  variant = "default",
}: DownloadAwardButtonProps) {
  const [isSaving, setIsSaving] = useState(false);

  async function handleDownload() {
    if (!targetRef.current) return;

    setIsSaving(true);

    try {
      const dataUrl = await toPng(targetRef.current, { pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = fileName;
      link.href = dataUrl;
      link.click();
    } catch {
      toast.error("Couldn't create the image. Try again.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Button variant={variant} onClick={handleDownload} disabled={isSaving}>
      <DownloadIcon />
      {isSaving ? "Preparing image" : "Download PNG"}
    </Button>
  );
}
