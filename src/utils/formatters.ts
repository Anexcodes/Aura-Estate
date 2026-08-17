import { Currency } from '../types';

export const CURRENCY_RATES: Record<Currency, { symbol: string; rate: number; label: string }> = {
  USD: { symbol: '$', rate: 1.0, label: 'USD ($)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP (£)' },
  AED: { symbol: 'AED ', rate: 3.67, label: 'AED (د.إ)' }
};

export function formatPrice(amount: number, currency: Currency = 'USD', compact: boolean = false): string {
  const { symbol, rate } = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;
  const converted = amount * rate;

  if (compact) {
    if (converted >= 1_000_000) {
      return `${symbol}${(converted / 1_000_000).toFixed(1)}M`;
    }
    if (converted >= 1_000) {
      return `${symbol}${(converted / 1_000).toFixed(0)}k`;
    }
  }

  return `${symbol}${Math.round(converted).toLocaleString('en-US')}`;
}

export function formatNumber(val: number): string {
  return val.toLocaleString('en-US');
}

export function calculateMortgage(
  homePrice: number,
  downPaymentPercent: number = 20,
  interestRateAnnual: number = 6.25,
  loanTermYears: number = 30,
  propertyTaxAnnual: number = 0,
  homeInsuranceAnnual: number = 0,
  hoaMonthly: number = 0
) {
  const downPaymentAmount = homePrice * (downPaymentPercent / 100);
  const principal = homePrice - downPaymentAmount;
  const monthlyInterestRate = (interestRateAnnual / 100) / 12;
  const totalPayments = loanTermYears * 12;

  let monthlyPrincipalAndInterest = 0;
  if (monthlyInterestRate > 0) {
    monthlyPrincipalAndInterest =
      (principal *
        (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalPayments))) /
      (Math.pow(1 + monthlyInterestRate, totalPayments) - 1);
  } else {
    monthlyPrincipalAndInterest = principal / totalPayments;
  }

  const monthlyPropertyTax = (propertyTaxAnnual || (homePrice * 0.011)) / 12;
  const monthlyInsurance = (homeInsuranceAnnual || (homePrice * 0.0035)) / 12;
  const totalMonthlyPayment = monthlyPrincipalAndInterest + monthlyPropertyTax + monthlyInsurance + hoaMonthly;

  return {
    downPaymentAmount,
    loanPrincipal: principal,
    monthlyPrincipalAndInterest: Math.round(monthlyPrincipalAndInterest),
    monthlyPropertyTax: Math.round(monthlyPropertyTax),
    monthlyInsurance: Math.round(monthlyInsurance),
    hoaMonthly: Math.round(hoaMonthly),
    totalMonthlyPayment: Math.round(totalMonthlyPayment),
    totalInterestPaid: Math.round((monthlyPrincipalAndInterest * totalPayments) - principal)
  };
}
