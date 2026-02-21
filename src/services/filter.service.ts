import { Transaction, InvalidTransaction, TransactionWithK } from "../models/transaction.model";
import { QPeriod, PPeriod, KPeriod } from "../models/period.model";
import { calculateCeilingAndRemanent } from "../utils/transactions.utils";
import { applyQRules, applyPRules, belongsToK } from "../utils/period.utils";

export function filterTransactions(
  q: QPeriod[],
  p: PPeriod[],
  k: KPeriod[],
  transactions: Transaction[],
) {
  const valid: TransactionWithK[] = [];
  const invalid: InvalidTransaction[] = [];
  const seen = new Set<string>();

  for (const tx of transactions) {
    const key = `${tx.date}-${tx.amount}`;

    // Duplicate check
    if (seen.has(key)) {
      invalid.push({ ...tx, message: "Duplicate transaction" });
      continue;
    }
    seen.add(key);

    // Negative check
    if (tx.amount < 0) {
      invalid.push({ ...tx, message: "Negative amounts are not allowed" });
      continue;
    }

    // Base calculation
    let { ceiling, remanent } = calculateCeilingAndRemanent(tx.amount);

    // Apply q rules (fixed override)
    remanent = applyQRules({ ...tx, remanent }, q);

    // Apply p rules (extra addition)
    remanent = applyPRules(remanent, tx, p);

    // Check k membership
    if (!belongsToK(tx, k)) {
      invalid.push({ ...tx, message: "Transaction outside K period" });
      continue;
    }

    valid.push({
      date: tx.date,
      amount: tx.amount,
      ceiling,
      remanent,
      inKPeriod: true,
    });
  }

  return { valid, invalid };
}