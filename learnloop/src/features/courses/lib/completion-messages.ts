// Playful Bangla lines for the toasts after a lesson. A random pick keeps them from getting stale.

const LESSON_DONE_LINES = [
  "ব্রেইন এখন একটু বেশি স্মার্ট 🧠",
  "এভাবে চললে নিজেই নিজের ফ্যান হয়ে যাবে 😎",
  "এক লেসন কম, এক ধাপ এগিয়ে 🚀",
  "এক কাপ চা খাও, তুমি এটা ডিজার্ভ করো ☕",
  "আলসেমি ০, তুমি ১ ⚽",
  "পড়াশোনা চলছে ফুল স্পিডে 🏎️",
];

export function pickRandom(lines: string[]) {
  return lines[Math.floor(Math.random() * lines.length)];
}

export function lessonDoneMessage(xp: number) {
  return { title: `লেসন খতম! +${xp} XP 🎉`, description: pickRandom(LESSON_DONE_LINES) };
}

export function dailyGoalMessage(xp: number, streak: number) {
  return {
    title: `আজকের টার্গেট ফিনিশ! +${xp} XP 🔥`,
    description: `স্ট্রিক এখন ${streak} দিন। আগুন জ্বলছে, নিভতে দিও না!`,
  };
}

export function moduleDoneMessage(xp: number, title: string, finishedOnTime: boolean, bonus: number) {
  return {
    title: `মডিউল খতম! +${xp} XP 🏆`,
    description: finishedOnTime
      ? `ডেডলাইনকে হারিয়ে দিলে! +${bonus} বোনাস XP পকেটে 💰`
      : `"${title}" শেষ। ট্রফি রুমে নতুন ট্রফি অপেক্ষা করছে।`,
  };
}

export function courseDoneMessage(xp: number) {
  return {
    title: `পুরো কোর্স শেষ!! +${xp} XP 🎓`,
    description: "তুমি তো লিজেন্ড! কোর্সের অ্যাওয়ার্ড ট্রফি রুমে রাখা আছে।",
  };
}

export function newBadgeMessage(badge: string) {
  return `নতুন ব্যাজ আনলক: ${badge} 🏅`;
}

export const LESSON_UNDONE_MESSAGE = "লেসনটা আবার বাকির খাতায় 📝";
