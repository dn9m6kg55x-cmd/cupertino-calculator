interface ModeSwitchProps {
  mode: 'standard' | 'finance';
  onChange: (mode: 'standard' | 'finance') => void;
}

export const ModeSwitch = ({ mode, onChange }: ModeSwitchProps) => (
  <div className="grid grid-cols-2 rounded-full bg-white/10 p-1" role="tablist" aria-label="Mode switch">
    {(['standard', 'finance'] as const).map((value) => (
      <button
        key={value}
        type="button"
        role="tab"
        aria-selected={mode === value}
        onClick={() => onChange(value)}
        className={`rounded-full px-4 py-2 text-sm capitalize transition ${
          mode === value ? 'bg-white text-bg shadow-md' : 'text-subtext hover:text-text'
        }`}
      >
        {value}
      </button>
    ))}
  </div>
);
