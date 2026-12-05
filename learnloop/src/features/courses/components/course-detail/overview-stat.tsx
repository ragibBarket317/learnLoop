type OverviewStatProps = {
  label: string;
  value: React.ReactNode;
  hint?: string;
};

export function OverviewStat({ label, value, hint }: OverviewStatProps) {
  return (
    <div className="flex flex-col gap-1 rounded-lg bg-muted/60 px-4 py-3">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="font-semibold">{value}</dd>
      {hint && <dd className="text-xs text-muted-foreground">{hint}</dd>}
    </div>
  );
}
