import { useEffect, useState } from 'react';
import Decimal from 'decimal.js';
import { formatCurrency } from '../engine/format';
import { calculateTip } from './finance';

interface TipToolProps {
  prefill?: { bill?: string; tipPercent?: string; people?: string };
  onUseResult?: (value: string) => void;
}

export const TipTool = ({ prefill, onUseResult }: TipToolProps) => {
  const [bill, setBill] = useState(prefill?.bill ?? '');
  const [tipPercent, setTipPercent] = useState(prefill?.tipPercent ?? '20');
  const [people, setPeople] = useState(prefill?.people ?? '1');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateTip> | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.bill) setBill(prefill.bill);
    if (prefill.tipPercent) setTipPercent(prefill.tipPercent);
    if (prefill.people) setPeople(prefill.people);
  }, [prefill]);

  const onCompute = () => {
    try {
      const billValue = new Decimal(bill || 0);
      const tipValue = new Decimal(tipPercent || 0);
      const peopleValue = new Decimal(people || 1);

      if (billValue.isNegative() || tipValue.isNegative()) {
        setError('Bill and tip must be non-negative.');
        setResult(null);
        return;
      }

      if (peopleValue.lessThan(1)) {
        setError('People must be at least 1.');
        setResult(null);
        return;
      }

      setResult(calculateTip(billValue, tipValue, peopleValue));
      setError(null);
    } catch {
      setError('Enter valid numbers.');
      setResult(null);
    }
  };

  return (
    <section className="rounded-3xl bg-white/5 p-4">
      <h3 className="mb-4 text-lg text-text">Tip</h3>
      <div className="grid gap-3">
        <label className="text-sm text-subtext">Bill amount
          <input aria-label="Bill amount" value={bill} onChange={(e) => setBill(e.target.value)} className="mt-1 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-text" />
        </label>
        <label className="text-sm text-subtext">Tip %
          <input aria-label="Tip percent" value={tipPercent} onChange={(e) => setTipPercent(e.target.value)} className="mt-1 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-text" />
        </label>
        <label className="text-sm text-subtext">People
          <input aria-label="People" value={people} onChange={(e) => setPeople(e.target.value)} className="mt-1 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-text" />
        </label>
        <button type="button" onClick={onCompute} className="rounded-xl bg-accent px-4 py-2 font-medium text-white transition active:scale-[0.98]">Compute</button>
      </div>

      {error ? <p className="mt-3 text-sm text-red-300">{error}</p> : null}

      {result ? (
        <div className="mt-4 grid gap-1 text-sm text-text">
          <p>Tip: ${formatCurrency(result.tipAmount)}</p>
          <p>Total: ${formatCurrency(result.total)}</p>
          <p>Per person: ${formatCurrency(result.perPerson)}</p>
          <button type="button" onClick={() => onUseResult?.(result.total.toString())} className="mt-2 rounded-xl bg-key px-4 py-2 text-left text-sm text-text">Use result in Calculator</button>
        </div>
      ) : null}
    </section>
  );
};
