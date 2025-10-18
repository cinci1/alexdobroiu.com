type KpiProps = {
  label: string;
  value: string;
  sublabel?: string;
};

export function Kpi({ label, value, sublabel }: KpiProps) {
  return (
    <div className="rounded-xl border border-black/10 dark:border-white/20 p-4 bg-background">
      <div className="text-xs uppercase tracking-wide text-black/60 dark:text-white/60">{label}</div>
      <div className="text-2xl font-semibold mt-1">{value}</div>
      {sublabel ? (
        <div className="text-xs mt-1 text-black/60 dark:text-white/60">{sublabel}</div>
      ) : null}
    </div>
  );
}
