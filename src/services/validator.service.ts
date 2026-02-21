import {
  Transaction,
  InvalidTransaction,
} from "../models/transaction.model";

export function validateTransactions(
  wage: number,
  transactions: Transaction[]
) {
  if (typeof wage !== "number" || wage < 0) {
    throw new Error("Invalid wage");
  }

  if (!Array.isArray(transactions)) {
    throw new Error("Transactions must be an array");
  }

  const valid: Transaction[] = [];
  const invalid: InvalidTransaction[] = [];
  const duplicate: InvalidTransaction[]=[];

  const seen = new Set<string>();

  for (const tx of transactions) {
    const key = `${tx.date}-${tx.amount}`;

    // duplicate check
    if (seen.has(key)) {
      duplicate.push({ ...tx, message: "Duplicate transaction" });
      continue;
    }
    seen.add(key);

    // negative amount
    if (tx.amount < 0) {
      invalid.push({
        ...tx,
        message: "Negative amounts are not allowed",
      });
      continue;
    }

    // ceiling > wage
    if (tx.ceiling > wage) {
      invalid.push({
        ...tx,
        message: "Ceiling exceeds wage limit",
      });
      continue;
    }

    valid.push(tx);
  }

  return { valid, invalid, duplicate };
}