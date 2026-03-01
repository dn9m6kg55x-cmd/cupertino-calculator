import Decimal from 'decimal.js';
import { formatDecimal } from './format';

export type Operator = '+' | '-' | '×' | '÷';

export type CalculatorKey =
  | '0'
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '.'
  | '+'
  | '-'
  | '×'
  | '÷'
  | '='
  | '±'
  | '%'
  | 'AC'
  | 'C'
  | '⌫';

export interface CalculatorState {
  current: string;
  stored: Decimal | null;
  pendingOp: Operator | null;
  lastOperator: Operator | null;
  lastOperand: Decimal | null;
  isNewEntry: boolean;
  justEvaluated: boolean;
  error: boolean;
}

type Action =
  | { type: 'press'; key: CalculatorKey }
  | { type: 'setValue'; value: string };

const DIGITS = new Set(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']);

export const initialCalculatorState = (): CalculatorState => ({
  current: '0',
  stored: null,
  pendingOp: null,
  lastOperator: null,
  lastOperand: null,
  isNewEntry: true,
  justEvaluated: false,
  error: false
});

const parseCurrent = (current: string): Decimal => new Decimal(current);

const applyOperator = (left: Decimal, right: Decimal, op: Operator): Decimal | null => {
  switch (op) {
    case '+':
      return left.plus(right);
    case '-':
      return left.minus(right);
    case '×':
      return left.times(right);
    case '÷':
      if (right.isZero()) {
        return null;
      }
      return left.div(right);
    default:
      return null;
  }
};

const toErrorState = (state: CalculatorState): CalculatorState => ({
  ...state,
  current: 'Error',
  error: true,
  isNewEntry: true,
  pendingOp: null,
  lastOperator: null,
  lastOperand: null
});

const startFreshIfNeeded = (state: CalculatorState): CalculatorState => {
  if (state.justEvaluated && !state.pendingOp) {
    return {
      ...state,
      stored: null,
      lastOperator: null,
      lastOperand: null,
      justEvaluated: false
    };
  }

  return state;
};

const onDigit = (state: CalculatorState, key: string): CalculatorState => {
  const base = startFreshIfNeeded(state);

  if (base.isNewEntry) {
    return {
      ...base,
      current: key,
      isNewEntry: false
    };
  }

  if (base.current === '0') {
    return {
      ...base,
      current: key
    };
  }

  if (base.current === '-0') {
    return {
      ...base,
      current: `-${key}`
    };
  }

  return {
    ...base,
    current: `${base.current}${key}`
  };
};

const onDecimal = (state: CalculatorState): CalculatorState => {
  const base = startFreshIfNeeded(state);

  if (base.isNewEntry) {
    return {
      ...base,
      current: '0.',
      isNewEntry: false
    };
  }

  if (base.current.includes('.')) {
    return base;
  }

  return {
    ...base,
    current: `${base.current}.`
  };
};

const onToggleSign = (state: CalculatorState): CalculatorState => {
  if (state.current === '0') {
    return state;
  }

  const current = state.current.startsWith('-') ? state.current.slice(1) : `-${state.current}`;

  return {
    ...state,
    current,
    stored: state.justEvaluated ? new Decimal(current) : state.stored
  };
};

const onPercent = (state: CalculatorState): CalculatorState => {
  const result = parseCurrent(state.current).div(100);

  return {
    ...state,
    current: formatDecimal(result),
    isNewEntry: false,
    stored: state.justEvaluated ? result : state.stored
  };
};

const onOperator = (state: CalculatorState, op: Operator): CalculatorState => {
  const currentValue = parseCurrent(state.current);

  if (state.pendingOp && !state.isNewEntry) {
    const left = state.stored ?? currentValue;
    const result = applyOperator(left, currentValue, state.pendingOp);

    if (!result) {
      return toErrorState(state);
    }

    return {
      ...state,
      current: formatDecimal(result),
      stored: result,
      pendingOp: op,
      isNewEntry: true,
      justEvaluated: false,
      lastOperator: null,
      lastOperand: null
    };
  }

  return {
    ...state,
    stored: state.stored ?? currentValue,
    pendingOp: op,
    isNewEntry: true,
    justEvaluated: false,
    lastOperator: null,
    lastOperand: null
  };
};

const onEquals = (state: CalculatorState): CalculatorState => {
  const currentValue = parseCurrent(state.current);

  if (state.pendingOp) {
    const left = state.stored ?? currentValue;
    const right = state.isNewEntry ? (state.lastOperand ?? currentValue) : currentValue;
    const result = applyOperator(left, right, state.pendingOp);

    if (!result) {
      return toErrorState(state);
    }

    return {
      ...state,
      current: formatDecimal(result),
      stored: result,
      pendingOp: null,
      lastOperator: state.pendingOp,
      lastOperand: right,
      isNewEntry: true,
      justEvaluated: true
    };
  }

  if (state.lastOperator && state.lastOperand) {
    const left = state.stored ?? currentValue;
    const result = applyOperator(left, state.lastOperand, state.lastOperator);

    if (!result) {
      return toErrorState(state);
    }

    return {
      ...state,
      current: formatDecimal(result),
      stored: result,
      isNewEntry: true,
      justEvaluated: true
    };
  }

  return state;
};

const onClearEntry = (state: CalculatorState): CalculatorState => ({
  ...state,
  current: '0',
  isNewEntry: true,
  justEvaluated: false
});

const onBackspace = (state: CalculatorState): CalculatorState => {
  if (state.isNewEntry || state.justEvaluated) {
    return state;
  }

  const next = state.current.slice(0, -1);
  if (!next || next === '-') {
    return {
      ...state,
      current: '0',
      isNewEntry: true
    };
  }

  return {
    ...state,
    current: next
  };
};

const press = (state: CalculatorState, key: CalculatorKey): CalculatorState => {
  if (state.error && key !== 'AC') {
    return state;
  }

  if (DIGITS.has(key)) {
    return onDigit(state, key);
  }

  switch (key) {
    case '.':
      return onDecimal(state);
    case '±':
      return onToggleSign(state);
    case '%':
      return onPercent(state);
    case '+':
    case '-':
    case '×':
    case '÷':
      return onOperator(state, key);
    case '=':
      return onEquals(state);
    case 'C':
      return onClearEntry(state);
    case 'AC':
      return initialCalculatorState();
    case '⌫':
      return onBackspace(state);
    default:
      return state;
  }
};

export const calculatorReducer = (state: CalculatorState, action: Action): CalculatorState => {
  if (action.type === 'setValue') {
    return {
      ...initialCalculatorState(),
      current: action.value,
      isNewEntry: true,
      stored: parseCurrent(action.value)
    };
  }

  return press(state, action.key);
};

export const pressKey = (state: CalculatorState, key: CalculatorKey): CalculatorState =>
  calculatorReducer(state, { type: 'press', key });

export const getUtilityKeyLabel = (state: CalculatorState): 'AC' | 'C' =>
  state.isNewEntry ? 'AC' : 'C';

export const setCalculatorValue = (state: CalculatorState, value: string): CalculatorState =>
  calculatorReducer(state, { type: 'setValue', value });
