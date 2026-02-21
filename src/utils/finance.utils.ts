export function compound(P: number, r: number, t: number): number {
  return P * Math.pow(1 + r, t);
}

export function adjustForInflation(A: number, inflation: number, t: number): number {
  return A / Math.pow(1 + inflation / 100, t);
}

export function tax(income: number): number {
  if (income <= 700000) return 0;
  if (income <= 1000000) return (income - 700000) * 0.10;
  if (income <= 1200000) return 30000 + (income - 1000000) * 0.15;
  if (income <= 1500000) return 60000 + (income - 1200000) * 0.20;
  return 120000 + (income - 1500000) * 0.30;
}

export function calculateTaxBenefit(income: number, invested: number): number {
  const deduction = Math.min(invested, income * 0.1, 200000);
  return tax(income) - tax(income - deduction);
}