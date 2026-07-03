import express from "express";
import {
  getAdminProfile,
  loginAdmin,
  logoutAdmin,
  registerAdmin,verifyAdminOtp
} from "../controller/admin.controller.js";
import { isAdminAuthenticated } from "../middleware/authMiddleware.js";
import {
  getDashboard,
  getUsers,
} from "../controller/admin.controller.js";
import {
  adminMiddleware,
} from "../middleware/adminMiddleware.js";

const router = express.Router();

// Auth Routes
router.post("/register", registerAdmin);
router.post("/verify-otp", verifyAdminOtp);
router.post("/login", loginAdmin);
router.get("/logout", isAdminAuthenticated,logoutAdmin);

// // Profile
router.get("/profile", isAdminAuthenticated ,getAdminProfile);
router.get(
  "/dashboard",
  isAdminAuthenticated,
  adminMiddleware,
  getDashboard
);

router.get(
  "/users",
  isAdminAuthenticated,
  adminMiddleware,
  getUsers
);

export default router;