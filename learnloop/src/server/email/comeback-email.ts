import "server-only";

import { XP_REWARDS } from "@/features/habits/lib/level";
import { getEnv } from "../config/env";
import { pickComebackMessage, TEN_MINUTE_RULE, toBanglaNumber as bn } from "./comeback-messages";
import { button, escapeHtml, layout } from "./email-layout";

export type ComebackNextLesson = {
  courseId: string;
  courseTitle: string;
  moduleNumber: number;
  moduleTitle: string;
  lessonTitle: string;
  moduleLessonsDone: number;
  moduleLessonsTotal: number;
  /** Days until the module deadline: 0 is today, negative is overdue, null is no deadline. */
  moduleDaysLeft: number | null;
};

export type ComebackEmailInput = {
  name: string;
  missedDays: number;
  today: string;
  motivation: string;
  streak: { current: number; longest: number };
  next: ComebackNextLesson | null;
  otherReminders: { title: string; body: string }[];
};

const BONUS = bn(XP_REWARDS.moduleOnTime);

function describeDeadline(next: ComebackNextLesson) {
  const daysLeft = next.moduleDaysLeft;
  const lessonsLeft = next.moduleLessonsTotal - next.moduleLessonsDone;

  if (daysLeft === null) {
    return `এই মডিউলে একটা ডেডলাইন দাও: সময়মতো শেষ করলে +${BONUS} বোনাস XP পাবে।`;
  }
  if (daysLeft < 0) {
    return `ডেডলাইন ${bn(-daysLeft)} দিন আগে পার হয়ে গেছে। তবু শেষ করো, প্রতিটা লেসনই গোনা হয়।`;
  }

  const when = daysLeft === 0 ? "ডেডলাইন আজই!" : daysLeft === 1 ? "ডেডলাইন কাল!" : `ডেডলাইন: আর ${bn(daysLeft)} দিন বাকি।`;
  const perDay = Math.ceil(lessonsLeft / (daysLeft + 1));
  return `⏳ ${when} দিনে ${bn(perDay)}টা করে লেসন করলেই সময়মতো শেষ, সাথে +${BONUS} বোনাস XP।`;
}

function describeStreak(streak: ComebackEmailInput["streak"]) {
  if (streak.current > 0) {
    return `🔥 তোমার ${bn(streak.current)} দিনের স্ট্রিক এখনো টিকে আছে। আজ লক্ষ্য পূরণ করলেই এটা বাঁচবে।`;
  }
  if (streak.longest > 0) {
    return `তোমার সেরা স্ট্রিক ছিল ${bn(streak.longest)} দিন। আজ থেকেই নতুন রেকর্ডের দিকে যাত্রা শুরু হতে পারে।`;
  }
  return "";
}

function nextLessonBox(next: ComebackNextLesson) {
  const lessonsLeft = next.moduleLessonsTotal - next.moduleLessonsDone;

  return `
    <div style="border:1px solid #d9dcef;border-radius:12px;padding:16px;margin:20px 0">
      <p style="margin:0;color:#5d6485;font-size:13px">${escapeHtml(next.courseTitle)}</p>
      <p style="margin:4px 0 0;font-size:13px">মডিউল ${bn(next.moduleNumber)}: ${escapeHtml(next.moduleTitle)}</p>
      <p style="margin:12px 0 4px;font-size:17px;font-weight:bold">পরের লেসন: ${escapeHtml(next.lessonTitle)}</p>
      <p style="margin:0;font-size:14px">${bn(next.moduleLessonsDone)}/${bn(next.moduleLessonsTotal)} লেসন শেষ, মডিউল শেষ করতে আর মাত্র ${bn(lessonsLeft)}টা বাকি।</p>
      <p style="margin:8px 0 0;font-size:14px">${describeDeadline(next)}</p>
    </div>`;
}

function otherRemindersList(items: ComebackEmailInput["otherReminders"]) {
  if (items.length === 0) return "";

  const list = items.map((item) => `<li>${escapeHtml(item.title)}: ${escapeHtml(item.body)}</li>`).join("");
  return `<p style="margin-top:24px;font-size:14px">আরও যা মনে রাখার:</p><ul style="font-size:14px;padding-left:18px">${list}</ul>`;
}

export function comebackEmail(input: ComebackEmailInput) {
  const message = pickComebackMessage(input.missedDays, input.today);
  const streakLine = describeStreak(input.streak);
  const href = input.next
    ? `${getEnv().APP_URL}/courses/${input.next.courseId}`
    : `${getEnv().APP_URL}/dashboard`;

  const paragraphs = message.paragraphs.map((text) => `<p>${text}</p>`).join("");
  const why = input.motivation
    ? `<p style="border-left:3px solid #2f44c9;padding-left:12px;color:#1b2140">তুমি নিজেই লিখেছিলে কেন শিখছ:<br><i>“${escapeHtml(input.motivation)}”</i></p>`
    : "";

  return {
    subject: message.subject,
    html: layout(
      `
      <p>হ্যালো ${escapeHtml(input.name.split(" ")[0])},</p>
      ${paragraphs}
      ${streakLine ? `<p>${streakLine}</p>` : ""}
      ${input.next ? nextLessonBox(input.next) : ""}
      <p style="background:#fff6c2;border-radius:8px;padding:12px;font-size:14px">${TEN_MINUTE_RULE}</p>
      ${why}
      <p style="margin-top:24px">${button("এখনই পরের লেসন শুরু করো", href)}</p>
      ${otherRemindersList(input.otherReminders)}
    `,
      "কোন ইমেইল পাবে, তা Settings থেকে বদলাতে পারো।",
    ),
  };
}
