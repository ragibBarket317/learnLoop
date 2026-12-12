"use client";

import { EyeIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getLessonPageImageUrls } from "../../lib/lesson-files";
import type { LessonFile } from "../../types";

type LessonFileViewerProps = {
  file: LessonFile;
};

/** Cloudinary sizes each page to this width; the dialog scales it down on small screens. */
const PAGE_WIDTH = 1200;

export function LessonFileViewer({ file }: LessonFileViewerProps) {
  const pageUrls = getLessonPageImageUrls(file, PAGE_WIDTH);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="size-8" aria-label={`Open ${file.originalName}`}>
          <EyeIcon />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="pr-6 break-all">{file.originalName || "লেসনের ফাইল"}</DialogTitle>
          <DialogDescription>
            {pageUrls.length > 1 ? `${pageUrls.length} পৃষ্ঠা, স্ক্রল করে পড়ো।` : "মন দিয়ে একবার চোখ বুলিয়ে নাও 👀"}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          {pageUrls.map((url, index) => (
            // Cloudinary already sizes and compresses the page, so next/image would only add a hop.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={url}
              src={url}
              alt={`পৃষ্ঠা ${index + 1}`}
              loading="lazy"
              className="w-full rounded-lg border bg-white"
            />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
