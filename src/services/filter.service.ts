import { Transaction, InvalidTransaction } from "../models/transaction.model";
import { QPeriod, PPeriod, KPeriod } from "../models/period.model";

function isInPeriod(date: string, start: string, end: string): boolean {
  const d = new Date(date).getTime();
  return (
    d >= new Date(start).getTime() &&
    d <= new Date(end).getTime()
  );
}

export function filterTransactions(
  q: QPeriod[],
  p: PPeriod[],
  k: KPeriod[],
  transactions: Transaction[]
) {
  const valid: any[] = [];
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

    // Negative amount
    if (tx.amount < 0) {
      invalid.push({
        ...tx,
        message: "Negative amounts are not allowed",
      });
      continue;
    }

    // STEP 1: Calculate ceiling & remanent
    const ceiling = Math.ceil(tx.amount / 100) * 100;
    let remanent = ceiling - tx.amount;

    // STEP 2: Apply Q (latest-start rule)
    const matchingQ = q
      .filter(period => isInPeriod(tx.date, period.start, period.end))
      .sort((a, b) =>
        new Date(b.start).getTime() - new Date(a.start).getTime()
      );

    if (matchingQ.length > 0) {
      remanent = matchingQ[0].fixed;
    }

    // STEP 3: Apply P (add all extras)
    const matchingP = p.filter(period =>
      isInPeriod(tx.date, period.start, period.end)
    );

    if (matchingP.length > 0) {
      const totalExtra = matchingP.reduce(
        (sum, period) => sum + period.extra,
        0
      );
      remanent += totalExtra;
    }

    // STEP 4: Check if belongs to at least one K
    const inK = k.some(period =>
      isInPeriod(tx.date, period.start, period.end)
    );

    if (!inK) {
      invalid.push({
        ...tx,
        message: "Transaction outside K period",
      });
      continue;
    }

    valid.push({
      date: tx.date,
      amount: tx.amount,
      ceiling,
      remanent,
      inKPeriod: true
    });
  }

  return { valid, invalid };
}