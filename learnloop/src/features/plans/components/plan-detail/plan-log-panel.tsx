"use client";

import { useState } from "react";
import { XIcon } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getErrorMessage } from "@/lib/api-client";
import { formatTimeAgo } from "@/lib/dates";
import type { CreateLogInput } from "../../schemas";
import type { PlanLog, PlanLogKind } from "../../types";

const LOG_LABELS: Record<PlanLogKind, string> = {
  decision: "Decision",
  update: "Update",
  checkin: "Check-in",
  note: "Note",
};

const KIND_VARIANTS = {
  decision: "default",
  update: "secondary",
  checkin: "success",
  note: "outline",
} as const;

type PlanLogPanelProps = {
  logs: PlanLog[];
  onAdd: (input: CreateLogInput) => Promise<void>;
  onDelete: (logId: string) => Promise<void>;
};

export function PlanLogPanel({ logs, onAdd, onDelete }: PlanLogPanelProps) {
  const [kind, setKind] = useState<PlanLogKind>("decision");
  const [text, setText] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!text.trim()) return;

    setIsSaving(true);
    try {
      await onAdd({ kind, text: text.trim() });
      setText("");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(logId: string) {
    try {
      await onDelete(logId);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  return (
    <section className="flex flex-col gap-3 rounded-xl border bg-card p-5">
      <div>
        <h2 className="font-semibold">সিদ্ধান্ত আর আপডেট</h2>
        <p className="text-xs text-muted-foreground">প্ল্যান কেন বদলাল। এটাই প্ল্যানের স্মৃতি 🧠</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <Textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="পুরনো চাকরি গেছে, নতুন জায়গায় জয়েন করেছি। এখন চাকরি বদলানোই আসল লক্ষ্য, তাই আগে ব্যাকএন্ড।"
          className="min-h-20 text-sm"
          aria-label="লগের লেখা"
        />
        <div className="flex gap-2">
          <Select value={kind} onValueChange={(value) => setKind(value as PlanLogKind)}>
            <SelectTrigger className="w-36" aria-label="Entry type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(LOG_LABELS) as PlanLogKind[]).map((value) => (
                <SelectItem key={value} value={value}>
                  {LOG_LABELS[value]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button type="submit" className="ml-auto" disabled={isSaving || !text.trim()}>
            {isSaving ? "Saving" : "Add to log"}
          </Button>
        </div>
      </form>

      {logs.length > 0 && (
        <ol className="flex flex-col gap-3 border-t pt-3">
          {logs.map((log) => (
            <li key={log.id} className="group flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <Badge variant={KIND_VARIANTS[log.kind]}>{LOG_LABELS[log.kind]}</Badge>
                <span className="text-xs text-muted-foreground">{formatTimeAgo(log.createdAt)}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-auto size-6 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
                  onClick={() => handleDelete(log.id)}
                  aria-label="Delete entry"
                >
                  <XIcon />
                </Button>
              </div>
              <p className="whitespace-pre-wrap text-sm">{log.text}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
