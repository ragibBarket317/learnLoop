import "server-only";

import { getEnv } from "../config/env";

function escapeHtml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function layout(content: string) {
  return `
  <div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;padding:24px;color:#1b2140">
    <p style="font-weight:bold;font-size:18px;margin:0 0 24px">LearnLoop</p>
    ${content}
    <p style="color:#5d6485;font-size:12px;margin-top:32px">
      You can change which emails you get in Settings.
    </p>
  </div>`;
}

function button(label: string, href: string) {
  return `<a href="${href}" style="display:inline-block;background:#2f44c9;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold">${label}</a>`;
}

export function passwordResetEmail(name: string, resetUrl: string) {
  return {
    subject: "Reset your LearnLoop password",
    html: layout(`
      <p>Hi ${escapeHtml(name)},</p>
      <p>Use the button below to set a new password. The link works for 30 minutes.</p>
      <p>${button("Set a new password", resetUrl)}</p>
      <p style="color:#5d6485">If you didn't ask for this, you can ignore this email.</p>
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
    subject: items.length === 1 ? items[0].title : `${items.length} things need your attention`,
    html: layout(`
      <p>Hi ${escapeHtml(name)},</p>
      <ul style="padding-left:18px">${list}</ul>
      <p>${button("Open LearnLoop", `${getEnv().APP_URL}/dashboard`)}</p>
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
    subject: `Your week: ${report.lessons} lessons`,
    html: layout(`
      <p>Hi ${escapeHtml(name)}, here is your week.</p>
      <table style="border-collapse:collapse;margin:16px 0">
        <tr><td style="padding:4px 16px 4px 0">Lessons done</td><td><b>${report.lessons}</b></td></tr>
        <tr><td style="padding:4px 16px 4px 0">Days you learned</td><td><b>${report.activeDays} of 7</b></td></tr>
        <tr><td style="padding:4px 16px 4px 0">Current streak</td><td><b>${report.streak} days</b></td></tr>
        <tr><td style="padding:4px 16px 4px 0">Total XP</td><td><b>${report.xp}</b></td></tr>
      </table>
      <p>${button("See your stats", `${getEnv().APP_URL}/stats`)}</p>
    `),
  };
}
