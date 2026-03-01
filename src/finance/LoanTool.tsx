import { useEffect, useState } from 'react';
import Decimal from 'decimal.js';
import { formatCurrency } from '../engine/format';
import { calculateLoanPayment } from './finance';

interface LoanToolProps {
  prefill?: { principal?: string; apr?: string; years?: string };
  onUseResult?: (value: string) => void;
}

export const LoanTool = ({ prefill, onUseResult }: LoanToolProps) => {
  const [principal, setPrincipal] = useState(prefill?.principal ?? '');
  const [apr, setApr] = useState(prefill?.apr ?? '');
  const [years, setYears] = useState(prefill?.years ?? '30');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateLoanPayment> | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.principal) setPrincipal(prefill.principal);
    if (prefill.apr) setApr(prefill.apr);
    if (prefill.years) setYears(prefill.years);
  }, [prefill]);

  const onCompute = () => {
    try {
      const principalValue = new Decimal(principal || 0);
      const aprValue = new Decimal(apr || 0);
      const yearsValue = new Decimal(years || 0);

      if (principalValue.lessThanOrEqualTo(0) || aprValue.lessThan(0) || yearsValue.lessThanOrEqualTo(0)) {
        setError('Principal and term must be positive, APR cannot be negative.');
        setResult(null);
        return;
      }

      setResult(calculateLoanPayment(principalValue, aprValue, yearsValue));
      setError(null);
    } catch {
      setError('Enter valid numbers.');
      setResult(null);
    }
  };

  return (
    <section className="rounded-3xl bg-white/5 p-4">
      <h3 className="mb-4 text-lg text-text">Loan Payment</h3>
      <div className="grid gap-3">
        <label className="text-sm text-subtext">Principal
          <input aria-label="Principal" value={principal} onChange={(e) => setPrincipal(e.target.value)} className="mt-1 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-text" />
        </label>
        <label className="text-sm text-subtext">APR %
          <input aria-label="APR" value={apr} onChange={(e) => setApr(e.target.value)} className="mt-1 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-text" />
        </label>
        <label className="text-sm text-subtext">Term (years)
          <input aria-label="Years" value={years} onChange={(e) => setYears(e.target.value)} className="mt-1 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-text" />
        </label>
        <button type="button" onClick={onCompute} className="rounded-xl bg-accent px-4 py-2 font-medium text-white transition active:scale-[0.98]">Compute</button>
      </div>

      {error ? <p className="mt-3 text-sm text-red-300">{error}</p> : null}

      {result ? (
        <div className="mt-4 grid gap-1 text-sm text-text">
          <p>Monthly payment: ${formatCurrency(result.monthlyPayment)}</p>
          <p className="text-xs text-subtext">Estimate. Taxes/fees not included.</p>
          <button type="button" onClick={() => onUseResult?.(result.monthlyPayment.toString())} className="mt-2 rounded-xl bg-key px-4 py-2 text-left text-sm text-text">Use payment in Calculator</button>
        </div>
      ) : null}
    </section>
  );
};
