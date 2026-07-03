import jwt from "jsonwebtoken";
import Vendor from "../model/vendormodel.js";

export const isVendorAuthenticated = async (
  req,
  res,
  next
) => {
  try {
    // Get Token From Cookie
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    // Verify Token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );


    console.log("Decoded Token:", decoded);

    const vendor = await Vendor.findById(decoded.id);

    console.log("Vendor Found:", vendor);

    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: "Vendor not found",
      });
    }

    // Check Vendor Verification
    if (!vendor.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Vendor is not verified by admin",
      });
    }

    // Store Vendor In Request
    req.vendor = vendor;

    next();
  } catch (error) {
    console.log("Vendor Auth Error:", error);

    res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};