import "server-only";

/**
 * Bangla come-back messages, sent after days without a lesson.
 * The tone changes with the gap: a light nudge after one day, honest talk about the
 * day-two motivation drop, a small challenge after a few days, a fresh start after a week.
 */

const BANGLA_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBanglaNumber(value: number) {
  return String(value).replace(/\d/g, (digit) => BANGLA_DIGITS[Number(digit)]);
}

type ComebackMessage = {
  subject: string;
  paragraphs: string[];
};

const NEVER_MISS_TWICE: ComebackMessage[] = [
  {
    subject: "গতকাল মিস হয়েছে, আজ আর না 💪",
    paragraphs: [
      "একদিন মিস করা কোনো ব্যাপার না, সবারই হয়। আসল নিয়মটা হলো: পরপর দুই দিন মিস করবে না। অভ্যাস ভাঙে দ্বিতীয় দিনে, প্রথম দিনে না।",
      "আজ শুধু একটা লেসন শেষ করো। তাহলেই তুমি আবার ট্র্যাকে।",
    ],
  },
  {
    subject: "তোমার কোর্সটা তোমার অপেক্ষায় আছে",
    paragraphs: [
      "গতকাল একটু বিরতি গেছে, ঠিক আছে। কিন্তু আজকের দিনটা এখনো তোমার হাতে।",
      "বড় কিছু করতে হবে না। শুধু পরের লেসনটা খোলো। শুরু করাটাই সবচেয়ে কঠিন, আর সেটা মাত্র এক ক্লিক দূরে।",
    ],
  },
  {
    subject: "আজকের ১০ মিনিট, কালকের আত্মবিশ্বাস",
    paragraphs: [
      "যারা প্রতিদিন একটু একটু করে শেখে, তারাই শেষ পর্যন্ত কোর্স শেষ করে। যারা একদিনে অনেক করে, তারা না।",
      "গতকাল মিস হয়েছে, তাই আজকের লেসনটা আরও জরুরি। চলো, আজই করে ফেলি।",
    ],
  },
];

const DAY_TWO_DIP: ComebackMessage[] = [
  {
    subject: "দুই দিন হয়ে গেল, এটাই সেই মুহূর্ত",
    paragraphs: [
      "শুরুর উত্তেজনা সাধারণত দুই-তিন দিনেই কমে যায়। এটা তোমার দোষ না, মানুষের মস্তিষ্ক এভাবেই কাজ করে। নতুনত্ব ফুরিয়ে গেলে কাজটা ভারী লাগে।",
      "যারা শেষ পর্যন্ত পৌঁছায়, তারা মোটিভেশনের অপেক্ষা করে না। তারা ছোট্ট একটা কাজ দিয়ে শুরু করে, আর কাজ শুরু করলেই মোটিভেশন ফিরে আসে।",
    ],
  },
  {
    subject: "মোটিভেশন চলে গেছে? সমস্যা নেই।",
    paragraphs: [
      "মোটিভেশন আসে-যায়, এটা স্বাভাবিক। কিন্তু অভ্যাস থেকে যায়। আর অভ্যাস তৈরি হয় ছোট ছোট পদক্ষেপে।",
      "আজ পুরো মডিউল না, শুধু একটা লেসন। আবার গতি ফিরে পেতে এটুকুই যথেষ্ট।",
    ],
  },
];

const COMEBACK: ComebackMessage[] = [
  {
    subject: "কামব্যাক চ্যালেঞ্জ: আজ মাত্র ১টা লেসন 🎯",
    paragraphs: [
      "{days} দিন বিরতি গেছে। কোনো সমস্যা নেই, যেখানে থেমেছিলে সেখান থেকেই আবার শুরু করা যায়।",
      "আজকের চ্যালেঞ্জ: শুধু একটা লেসন শেষ করো। ব্যস। তাহলেই তোমার কামব্যাক শুরু।",
    ],
  },
  {
    subject: "তুমি যেখানে থেমেছিলে, কোর্সটা এখনো সেখানেই আছে",
    paragraphs: [
      "{days} দিন ধরে কোনো লেসন হয়নি। কিন্তু যা শিখেছ তা হারায়নি। আবার শুরু করলে দেখবে সব মনে পড়ছে।",
      "সবচেয়ে কঠিন লেসন হলো বিরতির পরের প্রথম লেসনটা। ওটা পার হলে বাকিটা সহজ।",
    ],
  },
];

const FRESH_START: ComebackMessage[] = [
  {
    subject: "নতুন করে শুরু করার জন্য আজই ভালো দিন",
    paragraphs: [
      "{days} দিন হয়ে গেল, জানি। কিন্তু থেমে যাওয়া মানে হেরে যাওয়া না। থেমে থাকাটাই আসল হার।",
      "আগের সব ভুলে যাও। আজ একটা লেসন দিয়ে নতুন একটা স্ট্রিক শুরু করো।",
    ],
  },
  {
    subject: "তোমার লক্ষ্যটা এখনো তোমার অপেক্ষায়",
    paragraphs: [
      "যে কারণে কোর্সটা শুরু করেছিলে, সেই কারণটা কি বদলে গেছে? সম্ভবত না।",
      "পুরো কোর্স নিয়ে ভেবো না। শুধু পরের লেসনটা। একটা লেসন, একটা দিন: এভাবেই কোর্স শেষ হয়।",
    ],
  },
];

function getMessagesForGap(missedDays: number) {
  if (missedDays <= 1) return NEVER_MISS_TWICE;
  if (missedDays === 2) return DAY_TWO_DIP;
  if (missedDays < 7) return COMEBACK;
  return FRESH_START;
}

/** Picks a message for the gap. The date changes the pick, so the same words don't repeat every time. */
export function pickComebackMessage(missedDays: number, today: string): ComebackMessage {
  const messages = getMessagesForGap(missedDays);
  const dayOfMonth = Number(today.slice(8, 10));
  const message = messages[(missedDays + dayOfMonth) % messages.length];
  const days = toBanglaNumber(missedDays);

  return {
    subject: message.subject,
    paragraphs: message.paragraphs.map((text) => text.replaceAll("{days}", days)),
  };
}

export const TEN_MINUTE_RULE =
  "⏱️ ১০ মিনিটের নিয়ম: লেসনটা খোলো আর শুধু ১০ মিনিট দাও। তারপর থামতে চাইলে থেমে যেও। কিন্তু বেশিরভাগ সময় দেখবে, আর থামতে ইচ্ছা করছে না।";
