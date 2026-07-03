import express from "express";
import { createCategory, deleteCategory, getAllCategories, getSingleCategory, updateCategory } from "../controller/category.controller.js";
import { isVendorAuthenticated } from "../middleware/vendorAuthMiddleware.js";


const router = express.Router();

// Public Routes
router.get("/", getAllCategories);

router.get("/:id", getSingleCategory);

// Vendor Protected Routes
router.post("/create", isVendorAuthenticated, createCategory);

router.put("/update/:id", isVendorAuthenticated, updateCategory);

router.delete("/delete/:id", isVendorAuthenticated, deleteCategory);

export default router;