import { useMemo, useState } from 'react';
import { Display } from './components/Display';
import { Keypad } from './components/Keypad';
import { ModeSwitch } from './components/ModeSwitch';
import { parseAskIntent } from './finance/askParser';
import { LoanTool } from './finance/LoanTool';
import { PercentChangeTool } from './finance/PercentChangeTool';
import { TipTool } from './finance/TipTool';
import { useCalculator } from './hooks/useCalculator';

type FinanceTab = 'tip' | 'percent-change' | 'loan';
type PrefillState = {
  bill?: string;
  tipPercent?: string;
  people?: string;
  from?: string;
  to?: string;
  principal?: string;
  apr?: string;
  years?: string;
};

function App() {
  const [mode, setMode] = useState<'standard' | 'finance'>('standard');
  const [financeTab, setFinanceTab] = useState<FinanceTab>('tip');
  const [askInput, setAskInput] = useState('');
  const [askMessage, setAskMessage] = useState('Try: "tip 20% on 86.40"');
  const [prefill, setPrefill] = useState<PrefillState>({});

  const { display, utilityLabel, press, setFromExternal } = useCalculator();

  const onAskSubmit = () => {
    const intent = parseAskIntent(askInput);
    if (!intent) {
      setAskMessage('Could not parse. Try: "100 to 125" or "loan 450000 at 6.5 for 30 years"');
      return;
    }

    setMode('finance');
    setFinanceTab(intent.tool);
    setPrefill(intent.values as PrefillState);
    setAskMessage('Parsed. Prefilled tool inputs.');
  };

  const financeTabs = useMemo(
    () => [
      { id: 'tip' as const, label: 'Tip' },
      { id: 'percent-change' as const, label: '% Change' },
      { id: 'loan' as const, label: 'Loan' }
    ],
    []
  );

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,159,10,0.18),_rgba(10,11,16,1)_42%),linear-gradient(160deg,#0b0d14_0%,#08090e_100%)] px-3 py-6 text-text sm:px-5">
      <div className="mx-auto flex w-full max-w-md flex-col gap-4">
        <header className="rounded-3xl border border-white/10 bg-panel/70 p-4 backdrop-blur">
          <h1 className="text-xl font-medium">Cupertino Calculator</h1>
          <p className="text-sm text-subtext">Standard + finance tools</p>

          <div className="mt-4 grid gap-2">
            <label className="text-xs uppercase tracking-[0.15em] text-subtext" htmlFor="ask-bar">Ask</label>
            <div className="flex gap-2">
              <input
                id="ask-bar"
                aria-label="Ask"
                value={askInput}
                onChange={(e) => setAskInput(e.target.value)}
                placeholder="tip 20% on 86.40"
                className="w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm text-text"
              />
              <button
                type="button"
                onClick={onAskSubmit}
                className="rounded-xl bg-keyAlt px-4 py-2 text-sm text-text transition active:scale-[0.98]"
              >
                Parse
              </button>
            </div>
            <p className="text-xs text-subtext">{askMessage}</p>
          </div>
        </header>

        <ModeSwitch mode={mode} onChange={setMode} />

        {mode === 'standard' ? (
          <>
            <Display value={display} subtitle="Standard" />
            <Keypad utilityLabel={utilityLabel} onPress={press} />
          </>
        ) : (
          <section className="rounded-3xl border border-white/10 bg-panel/70 p-4 backdrop-blur">
            <div className="mb-4 grid grid-cols-3 gap-2">
              {financeTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFinanceTab(tab.id)}
                  className={`rounded-xl px-3 py-2 text-sm transition ${
                    financeTab === tab.id ? 'bg-accent text-white' : 'bg-key text-text'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {financeTab === 'tip' ? (
              <TipTool prefill={prefill} onUseResult={(value) => { setFromExternal(value); setMode('standard'); }} />
            ) : null}
            {financeTab === 'percent-change' ? (
              <PercentChangeTool prefill={prefill} onUseResult={(value) => { setFromExternal(value); setMode('standard'); }} />
            ) : null}
            {financeTab === 'loan' ? (
              <LoanTool prefill={prefill} onUseResult={(value) => { setFromExternal(value); setMode('standard'); }} />
            ) : null}
          </section>
        )}
      </div>
    </main>
  );
}

export default App;
