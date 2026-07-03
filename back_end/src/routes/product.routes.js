// routes/productRoutes.js

import express from "express";

import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
} from "../controller/product.controller.js";
import upload from "../middleware/multerMiddleware.js";
import { isVendorAuthenticated } from "../middleware/vendorAuthMiddleware.js";
import { isAdminAuthenticated } from "../middleware/authMiddleware.js";

const router = express.Router();

// =========================================
// PUBLIC ROUTES
// =========================================

router.get("/", getAllProducts);

router.get("/:id", getSingleProduct);

// =========================================
// VENDOR ROUTES
// =========================================

router.post(
  "/create",
  isVendorAuthenticated,
  upload.array("images", 5),
  createProduct,
);

router.put(
  "/update/:id",
  isVendorAuthenticated,
  upload.array("images", 5),
  updateProduct,
);

// =========================================
// DELETE ROUTE
// ADMIN OR VENDOR
// =========================================

router.delete(
  "/delete/:id",
  async (req, res, next) => {
    try {
      await isVendorAuthenticated(req, res, async () => {
        next();
      });
    } catch {
      await isAdminAuthenticated(req, res, next);
    }
  },
  deleteProduct,
);

export default router;