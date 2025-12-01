import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { addToCart, getCart, removeFromCart } from "../controllers/cartController.js";

const router = express.Router();

router.use(protect);
router.get("/", getCart);
router.post("/add", addToCart);
router.delete("/remove", removeFromCart);

export default router;
