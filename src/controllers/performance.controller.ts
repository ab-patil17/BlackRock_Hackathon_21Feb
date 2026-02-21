import { Request, Response } from "express";
import { getPerformanceReport } from "../services/performance.service";

export function performance(req: Request, res: Response) {
  try {
    const result = getPerformanceReport();
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
}
