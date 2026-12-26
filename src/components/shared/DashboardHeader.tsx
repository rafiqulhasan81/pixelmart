
type DashboardHeaderProps = {
  title: string;
  description: string;
};

export default function DashboardHeader({
  title,
  description,
}: DashboardHeaderProps) {
  return (
    <header className="mb-8 rounded-xl border border-border bg-card p-5">
      <h1 className="text-2xl font-bold text-foreground">
        {title}
      </h1>

      <p className="mt-1 text-sm text-foreground/60">
        {description}
      </p>
    </header>
  );
}
