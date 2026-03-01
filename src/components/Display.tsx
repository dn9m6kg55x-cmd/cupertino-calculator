interface DisplayProps {
  value: string;
  subtitle?: string;
}

export const Display = ({ value, subtitle }: DisplayProps) => (
  <section
    className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/0 p-5 shadow-glow"
    aria-live="polite"
  >
    <div className="min-h-6 text-right text-xs uppercase tracking-[0.2em] text-subtext">{subtitle ?? 'Standard'}</div>
    <div className="min-h-16 overflow-hidden text-right text-5xl font-light text-text sm:text-6xl">{value}</div>
  </section>
);
