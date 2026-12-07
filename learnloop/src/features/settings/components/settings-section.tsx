type SettingsSectionProps = {
  id?: string;
  title: string;
  description: string;
  children: React.ReactNode;
};

export function SettingsSection({ id, title, description, children }: SettingsSectionProps) {
  return (
    <section id={id} className="scroll-mt-20 grid gap-4 border-b py-8 first:pt-0 last:border-b-0 md:grid-cols-[16rem_1fr] md:gap-10">
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="rounded-xl border bg-card p-5">{children}</div>
    </section>
  );
}
