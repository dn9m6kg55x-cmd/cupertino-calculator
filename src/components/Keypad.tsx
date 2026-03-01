import type { CalculatorKey } from '../engine/calculatorEngine';

interface KeypadProps {
  utilityLabel: 'AC' | 'C';
  onPress: (key: CalculatorKey) => void;
}

interface KeySpec {
  label: string;
  value: CalculatorKey;
  variant: 'utility' | 'number' | 'operator';
  wide?: boolean;
}

export const Keypad = ({ utilityLabel, onPress }: KeypadProps) => {
  const keys: KeySpec[] = [
    { label: utilityLabel, value: utilityLabel, variant: 'utility' },
    { label: '±', value: '±', variant: 'utility' },
    { label: '%', value: '%', variant: 'utility' },
    { label: '÷', value: '÷', variant: 'operator' },
    { label: '7', value: '7', variant: 'number' },
    { label: '8', value: '8', variant: 'number' },
    { label: '9', value: '9', variant: 'number' },
    { label: '×', value: '×', variant: 'operator' },
    { label: '4', value: '4', variant: 'number' },
    { label: '5', value: '5', variant: 'number' },
    { label: '6', value: '6', variant: 'number' },
    { label: '-', value: '-', variant: 'operator' },
    { label: '1', value: '1', variant: 'number' },
    { label: '2', value: '2', variant: 'number' },
    { label: '3', value: '3', variant: 'number' },
    { label: '+', value: '+', variant: 'operator' },
    { label: '0', value: '0', variant: 'number', wide: true },
    { label: '.', value: '.', variant: 'number' },
    { label: '=', value: '=', variant: 'operator' }
  ];

  return (
    <section className="grid grid-cols-4 gap-3" aria-label="Calculator keypad">
      {keys.map((key) => (
        <button
          key={`${key.label}-${key.value}`}
          type="button"
          aria-label={key.label}
          onClick={() => onPress(key.value)}
          className={`h-16 rounded-full text-2xl text-text shadow-key transition active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
            key.variant === 'operator'
              ? 'bg-accent text-white'
              : key.variant === 'utility'
                ? 'bg-keyAlt'
                : 'bg-key'
          } ${key.wide ? 'col-span-2 text-left pl-7' : ''}`}
        >
          {key.label}
        </button>
      ))}
    </section>
  );
};
