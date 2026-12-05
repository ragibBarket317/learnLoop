import { formatLongDate, getGreeting } from "@/lib/dates";

type DashboardGreetingProps = {
  name: string;
};

export function DashboardGreeting({ name }: DashboardGreetingProps) {
  const firstName = name.split(" ")[0];
  const now = new Date();

  return (
    <div className="mb-6 flex flex-col gap-1">
      <p className="text-sm text-muted-foreground">{formatLongDate(now)}</p>
      <h1 className="text-2xl font-bold sm:text-3xl">
        {getGreeting(now)}, {firstName}
      </h1>
    </div>
  );
}
