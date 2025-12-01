import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { placeOrder } from "../controllers/orderController.js";

const router = express.Router();

router.use(protect);
router.post("/", placeOrder);

export default router;
