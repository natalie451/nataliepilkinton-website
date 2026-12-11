/** Fully amortizing DSCR math. Rates are whatever the visitor typed. */

export type DscrInputs = {
  monthlyRent: number;
  loanAmount: number;
  annualInterestPercent: number;
  termYears: number;
  annualTaxes: number;
  annualInsurance: number;
  monthlyHoa: number;
};

export type DscrResult = {
  principalAndInterest: number;
  monthlyTaxes: number;
  monthlyInsurance: number;
  monthlyHoa: number;
  pitia: number;
  dscr: number;
  rentFor1: number;
  rentFor125: number;
  cashFlowBeforeReserves: number;
};

/** Hypothetical inputs for the labeled Houston example. Not a listing, tax bill, or rate quote. */
export const illustrativeHoustonExample = {
  monthlyRent: 2000,
  purchasePrice: 250000,
  downPaymentPercent: 25,
  annualInterestPercent: 7,
  termYears: 30,
  annualTaxes: 6000,
  annualInsurance: 2400,
  monthlyHoa: 0,
} as const;

function cents(value: number) {
  return Math.round(value * 100) / 100;
}

export function loanFromPrice(price: number, downPercent: number) {
  if (!(price > 0) || downPercent < 0 || downPercent >= 100) return null;
  return cents(price * (1 - downPercent / 100));
}

/** Standard fully amortizing principal and interest. Interest-only is not modeled. */
export function monthlyPrincipalAndInterest(loan: number, annualInterestPercent: number, termYears: number) {
  if (!(loan > 0) || !(termYears > 0) || annualInterestPercent < 0) return null;
  const months = termYears * 12;
  if (annualInterestPercent === 0) return cents(loan / months);
  const monthlyRate = annualInterestPercent / 100 / 12;
  const factor = (1 + monthlyRate) ** months;
  return cents((loan * monthlyRate * factor) / (factor - 1));
}

export function computeDscr(input: DscrInputs): DscrResult | null {
  const principalAndInterest = monthlyPrincipalAndInterest(
    input.loanAmount,
    input.annualInterestPercent,
    input.termYears,
  );
  if (principalAndInterest === null) return null;
  if (input.monthlyRent < 0 || input.annualTaxes < 0 || input.annualInsurance < 0 || input.monthlyHoa < 0) return null;

  const monthlyTaxes = cents(input.annualTaxes / 12);
  const monthlyInsurance = cents(input.annualInsurance / 12);
  const monthlyHoa = cents(input.monthlyHoa);
  const pitia = cents(principalAndInterest + monthlyTaxes + monthlyInsurance + monthlyHoa);
  if (!(pitia > 0)) return null;

  const dscr = input.monthlyRent / pitia;
  return {
    principalAndInterest,
    monthlyTaxes,
    monthlyInsurance,
    monthlyHoa,
    pitia,
    dscr,
    rentFor1: pitia,
    rentFor125: cents(pitia * 1.25),
    cashFlowBeforeReserves: cents(input.monthlyRent - pitia),
  };
}

export function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export function formatRatio(value: number) {
  return value.toFixed(2);
}

export function parseNumber(raw: string) {
  const cleaned = raw.replace(/[$,%\s]/g, "");
  if (cleaned === "") return null;
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}
