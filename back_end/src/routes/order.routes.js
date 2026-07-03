import express from "express";
import {
  createOrder,
  getOrders,
} from "../controller/order.controller.js";
import { isUserAuthenticated } from "../middleware/userAuthMiddleware.js";

const router = express.Router();

router.post("/create", isUserAuthenticated, createOrder);
router.get("/all", getOrders);

export default router;