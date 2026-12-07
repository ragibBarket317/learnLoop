import { CheckIcon } from "lucide-react";

const sampleLessons = [
  { title: "ডাটাবেস কী জিনিস", done: true },
  { title: "DBMS কী জিনিস", done: true },
  { title: "ACID প্রপার্টি", done: true },
  { title: "ডাটা মডেল", done: false },
];

export function AuthBrandPanel() {
  return (
    <div className="paper-grid relative hidden flex-col justify-between border-r bg-card p-12 lg:flex">
      <p className="font-display text-lg font-bold">LearnLoop</p>

      <div className="flex max-w-md flex-col gap-8">
        <h2 className="text-5xl leading-[1.1] font-extrabold">
          দিনে একটা লেসন।
          <br />
          <span className="highlighter">প্রতিদিন। নো অজুহাত।</span>
        </h2>
        <ul className="flex flex-col gap-3 rounded-xl border bg-background/80 p-5">
          {sampleLessons.map((lesson) => (
            <li key={lesson.title} className="flex items-center gap-3 text-sm">
              {lesson.done ? (
                <span className="flex size-5 items-center justify-center rounded-md bg-success text-white">
                  <CheckIcon className="size-3.5" strokeWidth={3} />
                </span>
              ) : (
                <span className="size-5 rounded-md border-2 border-input" />
              )}
              <span className={lesson.done ? "text-muted-foreground line-through" : "font-medium"}>
                {lesson.title}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-sm text-muted-foreground">
        কোর্সের আউটলাইন পেস্ট করো, লেসনে টিক দাও, আর স্ট্রিকের আগুন জ্বালিয়ে রাখো 🔥
      </p>
    </div>
  );
}
