import { Request, Response } from "express";
import { parseTransactions } from "../services/transaction.service";
import { validateTransactions } from "../services/validator.service";
import { filterTransactions } from "../services/filter.service";

// Transaction Parser
export function parse(req: Request, res: Response) {
  console.log("inside parse")
  try {
    const { expenses } = req.body;
    const transactions = parseTransactions(expenses);

    res.json(transactions);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
}

// Transaction validator
export function validate(req: Request, res: Response) {
  console.log("inside validate")
  try {
    const { wage, transactions } = req.body;

    const result = validateTransactions(wage, transactions);

    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
}

// Transaction filter
export function filter(req: Request, res: Response) {
  try {
    const { q, p, k, transactions } = req.body;

    const result = filterTransactions(q, p, k, transactions);

    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
}
