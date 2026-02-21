import { Transaction } from "../models/transaction.model";
import { QPeriod, PPeriod, KPeriod } from "../models/period.model";

// chek if it is in period
function isInPeriod(date: string, start: string, end: string): boolean {
  const d = new Date(date).getTime();
  return d >= new Date(start).getTime() && d <= new Date(end).getTime();
}

// Apply q rules (fixed override)
export function applyQRules(tx: Transaction, q: QPeriod[]): number {
  const matchingQ = q
    .filter(period => isInPeriod(tx.date, period.start, period.end))
    .sort((a, b) => new Date(b.start).getTime() - new Date(a.start).getTime());

  return matchingQ.length > 0 ? matchingQ[0].fixed : tx.remanent;
}

// Apply p rules (extra addition)
export function applyPRules(remanent: number, tx: Transaction, p: PPeriod[]): number {
  const matchingP = p.filter(period => isInPeriod(tx.date, period.start, period.end));
  if (matchingP.length > 0) {
    const totalExtra = matchingP.reduce((sum, period) => sum + period.extra, 0);
    return remanent + totalExtra;
  }
  return remanent;
}

// Check k membership
export function belongsToK(tx: Transaction, k: KPeriod[]): boolean {
  return k.some(period => isInPeriod(tx.date, period.start, period.end));
}