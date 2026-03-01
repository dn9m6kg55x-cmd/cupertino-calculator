import { describe, expect, it } from 'vitest';
import { calculateLoanPayment, calculatePercentChange, calculateTip } from './finance';

describe('finance calculations', () => {
  it('calculates tip amount', () => {
    const result = calculateTip('86.40', '20', '1');
    expect(result.tipAmount.toDecimalPlaces(2).toString()).toBe('17.28');
  });

  it('calculates total with tip', () => {
    const result = calculateTip('86.40', '20', '1');
    expect(result.total.toDecimalPlaces(2).toString()).toBe('103.68');
  });

  it('calculates per-person split', () => {
    const result = calculateTip('100', '18', '4');
    expect(result.perPerson.toDecimalPlaces(2).toString()).toBe('29.5');
  });

  it('handles zero tip', () => {
    const result = calculateTip('50', '0', '2');
    expect(result.total.toString()).toBe('50');
  });

  it('calculates positive percent change', () => {
    const result = calculatePercentChange('100', '125');
    expect(result.isDefined).toBe(true);
    expect(result.percent?.toDecimalPlaces(2).toString()).toBe('25');
    expect(result.delta.toString()).toBe('25');
  });

  it('calculates negative percent change', () => {
    const result = calculatePercentChange('200', '150');
    expect(result.percent?.toDecimalPlaces(2).toString()).toBe('-25');
    expect(result.delta.toString()).toBe('-50');
  });

  it('returns undefined percent when from is zero', () => {
    const result = calculatePercentChange('0', '50');
    expect(result.isDefined).toBe(false);
    expect(result.percent).toBeNull();
    expect(result.delta.toString()).toBe('50');
  });

  it('computes PMT known example', () => {
    const result = calculateLoanPayment('100000', '6', '30');
    expect(result.monthlyPayment.toDecimalPlaces(2).toString()).toBe('599.55');
  });

  it('computes zero-rate loan payment', () => {
    const result = calculateLoanPayment('12000', '0', '1');
    expect(result.monthlyPayment.toDecimalPlaces(2).toString()).toBe('1000');
  });
});
