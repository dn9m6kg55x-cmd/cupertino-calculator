import Decimal from 'decimal.js';

const DISPLAY_SIG_DIGITS = 12;

export const formatDecimal = (value: Decimal, significantDigits = DISPLAY_SIG_DIGITS): string => {
  if (!value.isFinite()) {
    return 'Error';
  }

  if (value.isZero()) {
    return '0';
  }

  const abs = value.abs();
  const useScientific = abs.greaterThanOrEqualTo('1e12') || abs.lessThan('1e-9');

  if (useScientific) {
    return value.toExponential(6).replace('e+', 'e');
  }

  return value.toSignificantDigits(significantDigits).toString();
};

export const formatCurrency = (value: Decimal.Value): string => {
  const amount = new Decimal(value);
  return amount.toDecimalPlaces(2).toFixed(2);
};

export const formatPercent = (value: Decimal.Value): string => {
  const amount = new Decimal(value);
  return amount.toDecimalPlaces(2).toFixed(2);
};
