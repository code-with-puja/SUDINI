import express from "express";
import userRoutes from "./user.routes.js";
import venderRoutes from "./vendor.routes.js";
import adminRoutes from "./admin.routes.js";
import categoryRoutes from "./category.routes.js";
import productRoutes from "./product.routes.js";
import orderRoutes from "./order.routes.js";
import cartRoutes from "./cart.routes.js"


const router = express.Router();

// ========================================
// User Routes
// ========================================
router.use("/user", userRoutes);
router.use("/vender", venderRoutes);
router.use("/admin", adminRoutes);
router.use("/category",categoryRoutes);
router.use("/product", productRoutes);
router.use("/order", orderRoutes);
router.use("/cart",cartRoutes);


export default router;