import { describe, expect, it } from 'vitest';
import {
  getUtilityKeyLabel,
  initialCalculatorState,
  pressKey,
  type CalculatorKey
} from './calculatorEngine';

const pressSequence = (keys: CalculatorKey[]) =>
  keys.reduce((state, key) => pressKey(state, key), initialCalculatorState());

describe('calculatorEngine', () => {
  it('starts at 0', () => {
    expect(initialCalculatorState().current).toBe('0');
  });

  it('enters multi-digit numbers', () => {
    const state = pressSequence(['1', '2', '3']);
    expect(state.current).toBe('123');
  });

  it('handles decimal input once', () => {
    const state = pressSequence(['1', '.', '.', '5']);
    expect(state.current).toBe('1.5');
  });

  it('chains operations sequentially', () => {
    const state = pressSequence(['2', '+', '3', '+', '4', '=']);
    expect(state.current).toBe('9');
  });

  it('does immediate execution without precedence', () => {
    const state = pressSequence(['2', '+', '3', '×', '4', '=']);
    expect(state.current).toBe('20');
  });

  it('supports repeated equals', () => {
    const state = pressSequence(['5', '+', '2', '=', '=', '=']);
    expect(state.current).toBe('11');
  });

  it('uses current value when equals follows operator', () => {
    const state = pressSequence(['8', '-', '3', '=', '-', '=', '=']);
    expect(state.current).toBe('-5');
  });

  it('toggles sign', () => {
    const state = pressSequence(['9', '±']);
    expect(state.current).toBe('-9');
  });

  it('applies percent as divide by 100 on current entry', () => {
    const state = pressSequence(['5', '0', '%']);
    expect(state.current).toBe('0.5');
  });

  it('supports clear entry only', () => {
    const state = pressSequence(['1', '2', '+', '9', 'C', '3', '=']);
    expect(state.current).toBe('15');
  });

  it('all clear resets state', () => {
    const state = pressSequence(['1', '2', '+', '9', 'AC']);
    expect(state.current).toBe('0');
    expect(state.pendingOp).toBeNull();
  });

  it('returns to AC when not mid-entry', () => {
    expect(getUtilityKeyLabel(initialCalculatorState())).toBe('AC');
    const midEntry = pressSequence(['1']);
    expect(getUtilityKeyLabel(midEntry)).toBe('C');
  });

  it('handles divide by zero as Error', () => {
    const state = pressSequence(['8', '÷', '0', '=']);
    expect(state.current).toBe('Error');
    expect(state.error).toBe(true);
  });

  it('locks input in error until AC', () => {
    const errored = pressSequence(['8', '÷', '0', '=']);
    const blocked = pressKey(errored, '1');
    expect(blocked.current).toBe('Error');

    const recovered = pressKey(blocked, 'AC');
    expect(recovered.current).toBe('0');
    expect(recovered.error).toBe(false);
  });

  it('supports backspace during entry', () => {
    const state = pressSequence(['1', '2', '3', '⌫']);
    expect(state.current).toBe('12');
  });
});
