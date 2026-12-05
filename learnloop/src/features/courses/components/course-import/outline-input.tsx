import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const PLACEHOLDER = `# Module 1: Getting started
- What is a database
- What is a DBMS
- ACID properties

# Module 2: Tables
- Data types
- Create, update and delete rows`;

type OutlineInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function OutlineInput({ value, onChange }: OutlineInputProps) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border bg-card p-5">
      <Label htmlFor="course-outline">Course outline</Label>
      <p className="text-sm text-muted-foreground">
        Paste the whole outline from the course page, all modules at once. Lines starting with{" "}
        <code>#</code>, <code>Module 1</code>, <code>Section 1</code> or <code>মডিউল ১</code>{" "}
        become modules. Numbered outlines (<code>1.</code> / <code>1.1</code>), indented or
        bulleted lessons and blank lines between modules work too. Check the preview.
      </p>
      <Textarea
        id="course-outline"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={PLACEHOLDER}
        className="mt-1 min-h-80 font-mono text-[13px] leading-relaxed"
      />
    </div>
  );
}
