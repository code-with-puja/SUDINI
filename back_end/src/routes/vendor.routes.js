import express from "express";
import { loginVendor, registerVendor, verifyVendor, verifyVendorOtp } from "../controller/vendor.controller.js";
import { isAdminAuthenticated } from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/register", registerVendor);
router.post(
  "/verify-otp",
  verifyVendorOtp
);
router.post("/login", loginVendor);

router.put("/verify/:id", isAdminAuthenticated , verifyVendor);

export default router;