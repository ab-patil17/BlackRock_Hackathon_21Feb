import { Request, Response } from "express";
import { calculateNpsReturns, calculateIndexReturns } from "../services/returns.service";

export function returnsNps(req: Request, res: Response) {
  try {
    const { age, wage, inflation, q, p, k, transactions } = req.body;
    const result = calculateNpsReturns(age, wage, inflation, q, p, k, transactions);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
}

export function returnsIndex(req: Request, res: Response) {
  try {
    const { age, inflation, q, p, k, transactions } = req.body;
    const result = calculateIndexReturns(age, inflation, q, p, k, transactions);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
}