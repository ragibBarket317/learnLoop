/** A playful Bangla greeting for the time of day. */
export function getBanglaGreeting(date: Date) {
  const hour = date.getHours();

  if (hour < 5) return "এত রাতে পড়াশোনা? সাবাশ";
  if (hour < 12) return "শুভ সকাল";
  if (hour < 17) return "শুভ দুপুর";
  if (hour < 21) return "শুভ সন্ধ্যা";
  return "রাত হয়ে গেল, একটা লেসন হয়ে যাক";
}

export function formatBanglaDate(date: Date) {
  return date.toLocaleDateString("bn-BD", { weekday: "long", month: "long", day: "numeric" });
}
