import { Expense, Transaction } from "../models/transaction.model";
import { calculateCeilingAndRemanent } from "../utils/transactions.utils";

export function parseTransactions(expenses: Expense[]): Transaction[] {
  if (!Array.isArray(expenses)) {
    throw new Error("Expenses must be an array");
  }

  return expenses.map((expense, index) => {
    if (typeof expense !== "object" || expense === null) {
      throw new Error(`Expense at index ${index} must be an object`);
    }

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
    const { ceiling, remanent } = calculateCeilingAndRemanent(expense.amount);

    return {
      date: expense.date,
      amount: expense.amount,
      ceiling,
      remanent,
    };
  });
}