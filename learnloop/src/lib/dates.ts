const DAY_IN_MS = 24 * 60 * 60 * 1000;

export function startOfToday() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

export function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** "YYYY-MM-DD" for a moment in a given timezone, e.g. today in Asia/Dhaka. */
export function getDateKeyInTimeZone(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function parseDateKey(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(dateKey: string, days: number) {
  const date = parseDateKey(dateKey);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}

export function daysBetween(fromKey: string, toKey: string) {
  const diff = parseDateKey(toKey).getTime() - parseDateKey(fromKey).getTime();
  return Math.round(diff / DAY_IN_MS);
}

export function daysUntil(dateKey: string) {
  return daysBetween(toDateKey(startOfToday()), dateKey);
}

export function formatDate(dateKey: string) {
  return parseDateKey(dateKey).toLocaleDateString("bn-BD", {
    month: "short",
    day: "numeric",
  });
}

// Badges stay English ("Due Dec 7"), while the rest of the UI shows Bangla dates.
export function formatDateInEnglish(dateKey: string) {
  return parseDateKey(dateKey).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function formatRelativeDayInEnglish(dateKey: string) {
  const days = daysUntil(dateKey);

  if (days === 0) return "today";
  if (days === 1) return "tomorrow";
  if (days === -1) return "yesterday";
  if (days > 1) return `in ${days} days`;
  return `${Math.abs(days)} days ago`;
}

export function formatLongDate(date: Date) {
  return date.toLocaleDateString("bn-BD", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function formatRelativeDay(dateKey: string) {
  const days = daysUntil(dateKey);

  if (days === 0) return "আজ";
  if (days === 1) return "কাল";
  if (days === -1) return "গতকাল";
  if (days > 1) return `${days} দিন পর`;
  return `${Math.abs(days)} দিন আগে`;
}

export function formatTimeAgo(isoDate: string) {
  const minutes = Math.round((Date.now() - new Date(isoDate).getTime()) / 60000);

  if (minutes < 1) return "এইমাত্র";
  if (minutes < 60) return `${minutes} মিনিট আগে`;

  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} ঘণ্টা আগে`;

  return `${Math.round(hours / 24)} দিন আগে`;
}

export function getGreeting(date = new Date()) {
  const hour = date.getHours();

  if (hour < 12) return "শুভ সকাল";
  if (hour < 17) return "শুভ দুপুর";
  return "শুভ সন্ধ্যা";
}
