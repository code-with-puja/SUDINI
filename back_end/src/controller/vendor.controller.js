// =========================================
// REGISTER VENDOR

import Vendor from "../model/vendorModel.js";
import generateToken from "../util/Token.js";
import sendEmail from "../util/sendEmail.js";

// =========================================
export const registerVendor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      businessName,
      businessType,
      profileImage,
    } = req.body;

    // Validation
    if (!name || !email || !password || !phone || !businessName) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    // Check Existing Vendor
    const existingVendor = await Vendor.findOne({ email });

    if (existingVendor) {
      return res.status(400).json({
        success: false,
        message: "Vendor already exists",
      });
    }

    const otp =
      Math.floor(100000 + Math.random() * 900000)
        .toString();

    // Create Vendor
    const vendor = await Vendor.create({
      name,
      email,
      password,
      phone,
      businessName,
      businessType,
      profileImage,
      otp,
      otpExpire:
        Date.now() + 10 * 60 * 1000,
    });

    await sendEmail(email, otp);

    // Generate Token
    const token = generateToken(vendor._id);

    // Store Cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      success: true,
      message: "OTP sent to your email",
    });
  } catch (error) {
    console.log("Vendor Register Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================
// LOGIN VENDOR
// =========================================
export const loginVendor = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password",
      });
    }

    // Find Vendor
    const vendor = await Vendor.findOne({ email }).select("+password");

    if (!vendor) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Check Password
    const isPasswordMatched = await vendor.comparePassword(password);

    if (!isPasswordMatched) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Check Verification
    if (!vendor.isVerified) {
      return res.status(401).json({
        success: false,
        message:
          "Please verify your email first",
      });
    }

    // Generate Token
    const token = generateToken(vendor._id);

    // Store Cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      success: true,
      message: "Vendor login successful",

      vendor,
    });
  } catch (error) {
    console.log("Vendor Login Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================
// VERIFY VENDOR BY ADMIN
// =========================================
export const verifyVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id);

    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: "Vendor not found",
      });
    }

    vendor.isVerified = true;

    await vendor.save();

    res.status(200).json({
      success: true,
      message: "Vendor verified successfully",
      vendor,
    });
  } catch (error) {
    console.log("Vendor Verify Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================
// GET ALL VENDORS
// =========================================
export const getAllVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      vendors,
    });
  } catch (error) {
    console.log("Get Vendors Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyVendorOtp = async (
  req,
  res
) => {
  try {
    const { email, otp } = req.body;

    const vendor =
      await Vendor.findOne({ email });

    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: "Vendor not found",
      });
    }

    if (vendor.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    if (vendor.otpExpire < Date.now()) {
      return res.status(400).json({
        success: false,
        message: "OTP expired",
      });
    }

    vendor.isVerified = true;
    vendor.otp = undefined;
    vendor.otpExpire = undefined;

    await vendor.save();

    res.status(200).json({
      success: true,
      message: "Vendor verified successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};