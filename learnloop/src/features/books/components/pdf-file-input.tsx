"use client";

import { FileTextIcon } from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { FREE_PLAN_LIMIT_BYTES, formatBytes } from "../hooks/use-pdf-upload";

type PdfFileInputProps = {
  id: string;
  file: File | null;
  onChange: (file: File | null) => void;
  progress: number | null;
  disabled?: boolean;
};

export function PdfFileInput({ id, file, onChange, progress, disabled }: PdfFileInputProps) {
  return (
    <div className="flex flex-col gap-3">
      <label
        htmlFor={id}
        className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed bg-muted/30 px-6 py-8 text-center transition-colors hover:border-primary/50 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60"
      >
        <FileTextIcon className="size-6 text-muted-foreground" />
        <span className="text-sm font-medium">{file ? file.name : "Choose a PDF"}</span>
        <span className="text-xs text-muted-foreground">
          {file ? formatBytes(file.size) : "It goes straight to your Cloudinary account."}
        </span>
        <input
          id={id}
          type="file"
          accept="application/pdf,.pdf"
          className="sr-only"
          disabled={disabled}
          onChange={(event) => onChange(event.target.files?.[0] ?? null)}
        />
      </label>
      {file && file.size > FREE_PLAN_LIMIT_BYTES && (
        <p className="text-xs text-warning">
          This file is over 10 MB. Cloudinary&apos;s free plan may refuse it. Split the PDF into parts and
          add them to the same book one by one.
        </p>
      )}
      {progress !== null && (
        <div className="flex flex-col gap-1">
          <Progress value={progress} />
          <span className="text-xs text-muted-foreground">Uploading {progress}%</span>
        </div>
      )}
    </div>
  );
}
