import Decimal from 'decimal.js';

export interface TipResult {
  tipAmount: Decimal;
  total: Decimal;
  perPerson: Decimal;
}

export interface PercentChangeResult {
  delta: Decimal;
  percent: Decimal | null;
  isDefined: boolean;
}

export interface LoanPaymentResult {
  monthlyPayment: Decimal;
}

export const calculateTip = (bill: Decimal.Value, tipPercent: Decimal.Value, people: Decimal.Value = 1): TipResult => {
  const billAmount = new Decimal(bill);
  const tipRate = new Decimal(tipPercent).div(100);
  const peopleCount = new Decimal(people);

  const tipAmount = billAmount.times(tipRate);
  const total = billAmount.plus(tipAmount);

  return {
    tipAmount,
    total,
    perPerson: total.div(peopleCount)
  };
};

export const calculatePercentChange = (from: Decimal.Value, to: Decimal.Value): PercentChangeResult => {
  const fromValue = new Decimal(from);
  const toValue = new Decimal(to);
  const delta = toValue.minus(fromValue);

  if (fromValue.isZero()) {
    return {
      delta,
      percent: null,
      isDefined: false
    };
  }

  return {
    delta,
    percent: delta.div(fromValue).times(100),
    isDefined: true
  };
};

export const calculateLoanPayment = (
  principal: Decimal.Value,
  aprPercent: Decimal.Value,
  years: Decimal.Value
): LoanPaymentResult => {
  const principalValue = new Decimal(principal);
  const monthlyRate = new Decimal(aprPercent).div(100).div(12);
  const months = new Decimal(years).times(12);

  if (monthlyRate.isZero()) {
    return {
      monthlyPayment: principalValue.div(months)
    };
  }

  const onePlusRPower = monthlyRate.plus(1).pow(months);
  const numerator = principalValue.times(monthlyRate).times(onePlusRPower);
  const denominator = onePlusRPower.minus(1);

  return {
    monthlyPayment: numerator.div(denominator)
  };
};
