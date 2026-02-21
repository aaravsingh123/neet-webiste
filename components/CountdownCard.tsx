type CountdownCardProps = {
  label: string;
  value: string;
  highlight?: boolean;
};

export function CountdownCard({ label, value, highlight = false }: CountdownCardProps): JSX.Element {
  return (
    <div
      className={`rounded-2xl border p-5 text-center shadow-sm transition ${
        highlight
          ? 'border-brand-400/50 bg-brand-500/10 shadow-glow'
          : 'border-white/15 bg-white/5'
      }`}
    >
      <div className="text-3xl font-bold tracking-tight text-white md:text-4xl">{value}</div>
      <div className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-300">{label}</div>
    </div>
  );
}
