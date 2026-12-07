import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type CourseDetails = {
  title: string;
  sourceUrl: string;
  startDate: string;
  targetEndDate: string;
};

type CourseDetailsFieldsProps = {
  value: CourseDetails;
  onChange: (value: CourseDetails) => void;
};

export function CourseDetailsFields({ value, onChange }: CourseDetailsFieldsProps) {
  function updateField(field: keyof CourseDetails, fieldValue: string) {
    onChange({ ...value, [field]: fieldValue });
  }

  return (
    <fieldset className="grid gap-4 rounded-xl border bg-card p-5 sm:grid-cols-2">
      <legend className="sr-only">Course details</legend>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <Label htmlFor="course-title">Course title</Label>
        <Input
          id="course-title"
          value={value.title}
          onChange={(event) => updateField("title", event.target.value)}
          placeholder="ডাটাবেস ইঞ্জিনিয়ারিং"
          required
        />
      </div>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <Label htmlFor="course-url">Course link (optional)</Label>
        <Input
          id="course-url"
          type="url"
          value={value.sourceUrl}
          onChange={(event) => updateField("sourceUrl", event.target.value)}
          placeholder="https://"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="course-start">Start date</Label>
        <Input
          id="course-start"
          type="date"
          value={value.startDate}
          onChange={(event) => updateField("startDate", event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="course-end">Target end date (optional)</Label>
        <Input
          id="course-end"
          type="date"
          value={value.targetEndDate}
          onChange={(event) => updateField("targetEndDate", event.target.value)}
        />
      </div>
    </fieldset>
  );
}
