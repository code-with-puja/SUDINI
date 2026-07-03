// middleware/authMiddleware.js

import jwt from "jsonwebtoken";
import Admin from "../model/adminModel.js";


export const isAdminAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    console.log("TOKEN:", token);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    console.log("Decoded:", decoded);
    console.log("Admin ID:", decoded.id);

    const admin = await Admin.findById(decoded.id);

    console.log("Admin Found:", admin);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    req.admin = admin;

    next();
  } catch (error) {
    console.log("Auth Error:", error);

    res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};