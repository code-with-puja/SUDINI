import express from "express";
import { loginUser, registerUser, logoutUser, getUserProfile, updateUserProfile, verifyOtp } from "../controller/user.controller.js";
import { isUserAuthenticated } from "../middleware/userAuthMiddleware.js"

const router = express.Router();

// ------------------------------------------------------
// Admin Authentication Routes
// ------------------------------------------------------

// Register role
// POST -> /api/user/register
router.post("/register", registerUser);
router.post("/login", loginUser)
router.get("/logout", logoutUser);
router.get("/profile", isUserAuthenticated, getUserProfile);
router.put("/profile/update", isUserAuthenticated, updateUserProfile);
router.post("/verify-otp",verifyOtp);

export default router;