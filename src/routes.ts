import { Router } from "express";
import * as transactionController from "./controllers/transaction.controller";

const router = Router();

console.log("inside routes")

router.get("/health", (req, res) => {
  res.json({ message: "API is running successfully" });
});

router.post("/transactions/parse", transactionController.parse);
router.post("/transactions/validator", transactionController.validate);
router.post("/transactions/filter", transactionController.filter);


export default router;
