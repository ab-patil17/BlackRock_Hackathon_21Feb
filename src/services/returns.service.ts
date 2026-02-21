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

  const savingsByDates = k.map(period => {
    // For each k period, recalc remanents with q/p rules
    const amount = valid
      .filter(tx => new Date(tx.date) >= new Date(period.start) &&
                    new Date(tx.date) <= new Date(period.end))
      .reduce((sum, tx) => {
        let { ceiling, remanent } = calculateCeilingAndRemanent(tx.amount);
        remanent = applyQRules({ ...tx, remanent }, q);
        remanent = applyPRules(remanent, tx, p);
        return sum + remanent;
      }, 0);

    const A = compound(amount, 0.0711, years);
    const real = adjustForInflation(A, inflation, years);
    const taxBenefit = calculateTaxBenefit(wage * 12, amount);

    return {
      start: period.start,
      end: period.end,
      amount,
      profit: real - amount,
      taxBenefit
    };
  });

  return { totalTransactionAmount, totalCeiling, savingsByDates };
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

  const savingsByDates = k.map(period => {
    const amount = valid
      .filter(tx => new Date(tx.date) >= new Date(period.start) &&
                    new Date(tx.date) <= new Date(period.end))
      .reduce((sum, tx) => {
        let { ceiling, remanent } = calculateCeilingAndRemanent(tx.amount);
        remanent = applyQRules({ ...tx, remanent }, q);
        remanent = applyPRules(remanent, tx, p);
        return sum + remanent;
      }, 0);

    const A = compound(amount, 0.1449, years);
    const real = adjustForInflation(A, inflation, years);

    return {
      start: period.start,
      end: period.end,
      amount,
      profit: real - amount,
      taxBenefit: 0
    };
  });

  return { totalTransactionAmount, totalCeiling, savingsByDates };
}