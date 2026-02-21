import { Expense, Transaction } from "../models/transaction.model";

export function parseTransactions(expenses: Expense[]): Transaction[] {
  // Validate top-level structure
  if (!Array.isArray(expenses)) {
    throw new Error("Expenses must be an array");
  }

  return expenses.map((expense, index) => {
    // Validate object structure
    if (typeof expense !== "object" || expense === null) {
      throw new Error(`Expense at index ${index} must be an object`);
    }

    // Validate timestamp
    if (typeof expense.date !== "string") {
      throw new Error(
        `Timestamp at index ${index} must be a string`
      );
    }

    const date = new Date(expense.date);
    if (isNaN(date.getTime())) {
      throw new Error(
        `Invalid date format at index ${index}`
      );
    }

    // Validate amount
    if (typeof expense.amount !== "number" || isNaN(expense.amount)) {
      throw new Error(
        `Amount at index ${index} must be a valid number`
      );
    }

    if (expense.amount < 0) {
      throw new Error(
        `Amount at index ${index} cannot be negative`
      );
    }

    // Business logic
    const ceiling = Math.ceil(expense.amount / 100) * 100;
    const remanent = ceiling - expense.amount;

    return {
      date: expense.date,
      amount: expense.amount,
      ceiling,
      remanent,
    };
  });
}