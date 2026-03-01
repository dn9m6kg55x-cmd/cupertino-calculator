import { useEffect, useState } from 'react';
import Decimal from 'decimal.js';
import { formatPercent } from '../engine/format';
import { calculatePercentChange } from './finance';

interface PercentChangeToolProps {
  prefill?: { from?: string; to?: string };
  onUseResult?: (value: string) => void;
}

export const PercentChangeTool = ({ prefill, onUseResult }: PercentChangeToolProps) => {
  const [from, setFrom] = useState(prefill?.from ?? '');
  const [to, setTo] = useState(prefill?.to ?? '');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculatePercentChange> | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.from) setFrom(prefill.from);
    if (prefill.to) setTo(prefill.to);
  }, [prefill]);

  const onCompute = () => {
    try {
      const resultValue = calculatePercentChange(new Decimal(from || 0), new Decimal(to || 0));
      setResult(resultValue);
      setError(resultValue.isDefined ? null : 'Percent change is undefined when the starting value is 0.');
    } catch {
      setError('Enter valid numbers.');
      setResult(null);
    }
  };

  return (
    <section className="rounded-3xl bg-white/5 p-4">
      <h3 className="mb-4 text-lg text-text">Percent Change</h3>
      <div className="grid gap-3">
        <label className="text-sm text-subtext">From
          <input aria-label="From" value={from} onChange={(e) => setFrom(e.target.value)} className="mt-1 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-text" />
        </label>
        <label className="text-sm text-subtext">To
          <input aria-label="To" value={to} onChange={(e) => setTo(e.target.value)} className="mt-1 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-text" />
        </label>
        <button type="button" onClick={onCompute} className="rounded-xl bg-accent px-4 py-2 font-medium text-white transition active:scale-[0.98]">Compute</button>
      </div>

      {error ? <p className="mt-3 text-sm text-red-300">{error}</p> : null}

      {result ? (
        <div className="mt-4 grid gap-1 text-sm text-text">
          <p>Delta: {result.delta.toString()}</p>
          <p>Percent: {result.isDefined ? `${formatPercent(result.percent ?? 0)}%` : '—'}</p>
          <button type="button" onClick={() => onUseResult?.(result.delta.toString())} className="mt-2 rounded-xl bg-key px-4 py-2 text-left text-sm text-text">Use delta in Calculator</button>
        </div>
      ) : null}
    </section>
  );
};
