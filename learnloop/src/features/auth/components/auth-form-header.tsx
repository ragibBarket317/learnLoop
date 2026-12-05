type AuthFormHeaderProps = {
  title: string;
  description: React.ReactNode;
};

export function AuthFormHeader({ title, description }: AuthFormHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-2">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
