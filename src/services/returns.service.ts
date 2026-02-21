import { filterTransactions } from "./filter.service";
import { Transaction } from "../models/transaction.model";
import { QPeriod, PPeriod, KPeriod } from "../models/period.model";
import { calculateCeilingAndRemanent } from "../utils/transactions.utils";
import { applyQRules, applyPRules, belongsToK } from "../utils/period.utils";
import { compound, adjustForInflation, calculateTaxBenefit } from "../utils/finance.utils";

export function calculateNpsReturns(
  age: number,
  wage: number,
  inflation: number,
  q: QPeriod[],
  p: PPeriod[],
  k: KPeriod[],
  transactions: Transaction[]
) {
  const { valid } = filterTransactions(q, p, k, transactions);

  const totalTransactionAmount = valid.reduce((sum, tx) => sum + tx.amount, 0);
  const totalCeiling = valid.reduce((sum, tx) => sum + tx.ceiling, 0);

  const years = age < 60 ? 60 - age : 5;

  // Pre-group savings by k periods
  const savingsByDates: Record<string, { start: string; end: string; amount: number }> = {};
  k.forEach(period => {
    const key = `${period.start}_${period.end}`;
    savingsByDates[key] = { start: period.start, end: period.end, amount: 0 };
  });

  // Single pass over transactions
  for (const tx of valid) {
    let { remanent } = calculateCeilingAndRemanent(tx.amount);
    remanent = applyQRules({ ...tx, remanent }, q);
    remanent = applyPRules(remanent, tx, p);

    for (const period of k) {
      if (belongsToK(tx, [period])) {
        const key = `${period.start}_${period.end}`;
        savingsByDates[key].amount += remanent;
      }
    }
  }

  const savingsByDatesArr = Object.values(savingsByDates).map(({ start, end, amount }) => {
    const A = compound(amount, 0.0711, years);
    const real = adjustForInflation(A, inflation, years);
    const taxBenefit = calculateTaxBenefit(wage * 12, amount);

    return { start, end, amount, profit: real - amount, taxBenefit };
  });

  return { totalTransactionAmount, totalCeiling, savingsByDates: savingsByDatesArr };
}

export function calculateIndexReturns(
  age: number,
  inflation: number,
  q: QPeriod[],
  p: PPeriod[],
  k: KPeriod[],
  transactions: Transaction[]
) {
  const { valid } = filterTransactions(q, p, k, transactions);

  const totalTransactionAmount = valid.reduce((sum, tx) => sum + tx.amount, 0);
  const totalCeiling = valid.reduce((sum, tx) => sum + tx.ceiling, 0);

  const years = age < 60 ? 60 - age : 5;

  const savingsByDates: Record<string, { start: string; end: string; amount: number }> = {};
  k.forEach(period => {
    const key = `${period.start}_${period.end}`;
    savingsByDates[key] = { start: period.start, end: period.end, amount: 0 };
  });

  for (const tx of valid) {
    let { remanent } = calculateCeilingAndRemanent(tx.amount);
    remanent = applyQRules({ ...tx, remanent }, q);
    remanent = applyPRules(remanent, tx, p);

    for (const period of k) {
      if (belongsToK(tx, [period])) {
        const key = `${period.start}_${period.end}`;
        savingsByDates[key].amount += remanent;
      }
    }
  }

  const savingsByDatesArr = Object.values(savingsByDates).map(({ start, end, amount }) => {
    const A = compound(amount, 0.1449, years);
    const real = adjustForInflation(A, inflation, years);

    return { start, end, amount, profit: real - amount, taxBenefit: 0 };
  });

  return { totalTransactionAmount, totalCeiling, savingsByDates: savingsByDatesArr };
}