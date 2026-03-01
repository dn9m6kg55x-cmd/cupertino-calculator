import { useEffect, useMemo, useReducer } from 'react';
import {
  calculatorReducer,
  getUtilityKeyLabel,
  initialCalculatorState,
  type CalculatorKey
} from '../engine/calculatorEngine';

const mapKeyboardKey = (key: string, utilityLabel: 'AC' | 'C'): CalculatorKey | null => {
  if (/^[0-9]$/.test(key)) {
    return key as CalculatorKey;
  }

  switch (key) {
    case '.':
      return '.';
    case '+':
      return '+';
    case '-':
      return '-';
    case '*':
      return '×';
    case '/':
      return '÷';
    case '%':
      return '%';
    case 'Enter':
    case '=':
      return '=';
    case 'Backspace':
      return '⌫';
    case 'Escape':
      return 'AC';
    case 'c':
    case 'C':
      return utilityLabel;
    default:
      return null;
  }
};

export const useCalculator = () => {
  const [state, dispatch] = useReducer(calculatorReducer, undefined, initialCalculatorState);

  const utilityLabel = useMemo(() => getUtilityKeyLabel(state), [state]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const mapped = mapKeyboardKey(event.key, utilityLabel);
      if (!mapped) {
        return;
      }

      event.preventDefault();
      dispatch({ type: 'press', key: mapped });
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [utilityLabel]);

  return {
    state,
    display: state.current,
    utilityLabel,
    press: (key: CalculatorKey) => dispatch({ type: 'press', key }),
    setFromExternal: (value: string) => dispatch({ type: 'setValue', value })
  };
};
