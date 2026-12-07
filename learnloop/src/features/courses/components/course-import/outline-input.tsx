import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const PLACEHOLDER = `# মডিউল ১: শুরুর কথা
- ডাটাবেস কী জিনিস
- DBMS কী জিনিস
- ACID প্রপার্টি

# মডিউল ২: টেবিল
- ডাটা টাইপ
- রো বানানো, বদলানো আর মোছা`;

type OutlineInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function OutlineInput({ value, onChange }: OutlineInputProps) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border bg-card p-5">
      <Label htmlFor="course-outline">Course outline</Label>
      <p className="text-sm text-muted-foreground">
        কোর্স পেজ থেকে পুরো আউটলাইনটা একবারে পেস্ট করে দাও। যে লাইন{" "}
        <code>#</code>, <code>Module 1</code>, <code>Section 1</code> বা <code>মডিউল ১</code>{" "}
        দিয়ে শুরু, সেটা মডিউল হবে। নম্বর দেওয়া আউটলাইন (<code>1.</code> / <code>1.1</code>), ইন্ডেন্ট বা
        বুলেট দেওয়া লেসন, মাঝে ফাঁকা লাইন সবই চলবে। পাশের প্রিভিউতে মিলিয়ে নাও।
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
