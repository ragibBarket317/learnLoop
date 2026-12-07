import "server-only";

import { getEnv } from "../config/env";
import { button, escapeHtml, layout } from "./email-layout";

export function passwordResetEmail(name: string, resetUrl: string) {
  return {
    subject: "LearnLoop পাসওয়ার্ড ভুলে গেছ? চলো ঠিক করি 🔑",
    html: layout(`
      <p>হ্যালো ${escapeHtml(name)},</p>
      <p>নিচের বাটনে চাপ দিয়ে নতুন পাসওয়ার্ড বানাও। লিংকটা ৩০ মিনিট কাজ করবে।</p>
      <p>${button("নতুন পাসওয়ার্ড বানাও", resetUrl)}</p>
      <p style="color:#5d6485">তুমি না চেয়ে থাকলে এই ইমেইলটা নিশ্চিন্তে ইগনোর করো।</p>
    `),
  };
}

type DigestItem = {
  title: string;
  body: string;
};

export function reminderDigestEmail(name: string, items: DigestItem[]) {
  const list = items
    .map((item) => `<li style="margin-bottom:12px"><b>${escapeHtml(item.title)}</b><br>${escapeHtml(item.body)}</li>`)
    .join("");

  return {
    subject: items.length === 1 ? items[0].title : `${items.length}টা জিনিস তোমার অপেক্ষায় 👀`,
    html: layout(`
      <p>হ্যালো ${escapeHtml(name)},</p>
      <ul style="padding-left:18px">${list}</ul>
      <p>${button("LearnLoop খোলো", `${getEnv().APP_URL}/dashboard`)}</p>
    `),
  };
}

type WeeklyReport = {
  lessons: number;
  activeDays: number;
  streak: number;
  xp: number;
};

export function weeklyReportEmail(name: string, report: WeeklyReport) {
  return {
    subject: `তোমার সপ্তাহ: ${report.lessons}টা লেসন 📊`,
    html: layout(`
      <p>হ্যালো ${escapeHtml(name)}, এই নাও তোমার সপ্তাহের হিসাব।</p>
      <table style="border-collapse:collapse;margin:16px 0">
        <tr><td style="padding:4px 16px 4px 0">লেসন শেষ</td><td><b>${report.lessons}</b></td></tr>
        <tr><td style="padding:4px 16px 4px 0">শেখার দিন</td><td><b>৭ দিনের মধ্যে ${report.activeDays}</b></td></tr>
        <tr><td style="padding:4px 16px 4px 0">এখনকার স্ট্রিক</td><td><b>${report.streak} দিন 🔥</b></td></tr>
        <tr><td style="padding:4px 16px 4px 0">মোট XP</td><td><b>${report.xp}</b></td></tr>
      </table>
      <p>${button("পুরো হিসাব দেখো", `${getEnv().APP_URL}/stats`)}</p>
    `),
  };
}

export function testEmail(name: string) {
  return {
    subject: "LearnLoop টেস্ট ইমেইল 📬",
    html: layout(`
      <p>হ্যালো ${escapeHtml(name)},</p>
      <p>এই ইমেইলটা পেয়েছ মানে তোমার Resend সেটআপ একদম ঠিকঠাক কাজ করছে 🎉</p>
      <p>এখন থেকে রিমাইন্ডার, সাপ্তাহিক রিপোর্ট আর ফিরে আসার ইমেইল এই পথেই যাবে।</p>
    `),
  };
}
