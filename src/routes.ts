import { Router } from "express";
import * as transactionController from "./controllers/transaction.controller";
import * as returnsController from "./controllers/returns.controller";
import * as performanceController from "./controllers/performance.controller";

const router = Router();

console.log("inside routes")

router.get("/health", (req, res) => {
  res.json({ message: "API is running successfully" });
});

router.post("/transactions/parse", transactionController.parse);
router.post("/transactions/validator", transactionController.validate);
router.post("/transactions/filter", transactionController.filter);
router.post("/returns/nps", returnsController.returnsNps);
router.post("/returns/index", returnsController.returnsIndex);
router.get("/performance", performanceController.performance);


export default router;
