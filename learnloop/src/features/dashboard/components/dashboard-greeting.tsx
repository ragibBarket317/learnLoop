import Link from "next/link";

import { formatBanglaDate, getBanglaGreeting } from "../lib/get-bangla-greeting";

type DashboardGreetingProps = {
  name: string;
  motivation: string;
};

export function DashboardGreeting({ name, motivation }: DashboardGreetingProps) {
  const firstName = name.split(" ")[0];
  const now = new Date();

  return (
    <div className="mb-6 flex flex-col gap-1">
      <p className="text-sm text-muted-foreground">{formatBanglaDate(now)}</p>
      <h1 className="text-2xl font-bold sm:text-3xl">
        {getBanglaGreeting(now)}, {firstName}!
      </h1>
      {motivation ? (
        <p className="mt-1 text-sm text-muted-foreground">
          তোমার কারণ: <span className="font-medium text-foreground italic">“{motivation}”</span>
        </p>
      ) : (
        <Link href="/settings#your-why" className="mt-1 self-start text-sm text-primary hover:underline">
          কেন শিখছ, এক লাইনে লিখে রাখো। অলস দিনে কাজে দেবে 😉
        </Link>
      )}
    </div>
  );
}
