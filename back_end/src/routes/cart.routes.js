import express from "express";
import { addToCart } from "../controller/cart.controller.js";
import { isUserAuthenticated } from "../middleware/userAuthMiddleware.js";

const router = express.Router();

router.post("/add", isUserAuthenticated, addToCart);

export default router;