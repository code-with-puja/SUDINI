import Admin from "../model/adminModel.js";
import generateToken from "../util/Token.js";
import sendEmail from "../util/sendEmail.js";
import User from "../model/usermodel.js";
import Product from "../model/productmodel.js";
import Order from "../model/orderModel.js";

// =========================================
// REGISTER ADMIN
// =========================================
export const registerAdmin = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      profileImage,
    } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    // Check Existing Admin
    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        message: "Admin already exists",
      });
    }

    const otp =
      Math.floor(100000 + Math.random() * 900000)
        .toString();

    // Create Admin
    const admin = await Admin.create({
      name,
      email,
      password,
      otp,
      otpExpire:
        Date.now() + 10 * 60 * 1000,
    });

    await sendEmail(email, otp);

    // Generate Token
    const token = generateToken(admin._id);

    // Store Cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      success: true,
      message: "OTP sent to email",
    });
  } catch (error) {
    console.log("Admin Register Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================
// LOGIN ADMIN
// =========================================
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password",
      });
    }

    // Find Admin
    const admin = await Admin.findOne({ email }).select("+password");

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (!admin.isVerified) {
      return res.status(401).json({
        success: false,
        message:
          "Please verify email first",
      });
    }

    // Compare Password
    const isPasswordMatched = await admin.comparePassword(password);

    if (!isPasswordMatched) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Generate Token
    const token = generateToken(admin._id);

    // Store Cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      success: true,
      message: "Admin login successful",

      admin,
    });
  } catch (error) {
    console.log("Admin Login Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================
// LOGOUT ADMIN
// =========================================
export const logoutAdmin = async (req, res) => {
  try {
    res.cookie("token", "", {
      httpOnly: true,
      expires: new Date(0),
    });

    res.status(200).json({
      success: true,
      message: "Admin logout successful",
    });
  } catch (error) {
    console.log("Admin Logout Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================
// GET ADMIN PROFILE
// =========================================
export const getAdminProfile = async (req, res) => {
  try {
    const admin = await Admin.findById(decoded.id);

    res.status(200).json({
      success: true,
      admin,
    });
  } catch (error) {
    console.log("Get Admin Profile Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyAdminOtp = async (
  req,
  res
) => {
  const { email, otp } = req.body;

  const admin =
    await Admin.findOne({ email });

  if (!admin) {
    return res.status(404).json({
      success: false,
      message: "Admin not found",
    });
  }

  if (admin.otp !== otp) {
    return res.status(400).json({
      success: false,
      message: "Invalid OTP",
    });
  }

  if (admin.otpExpire < Date.now()) {
    return res.status(400).json({
      success: false,
      message: "OTP Expired",
    });
  }

  admin.isVerified = true;
  admin.otp = undefined;
  admin.otpExpire = undefined;

  await admin.save();

  res.status(200).json({
    success: true,
    message: "Admin verified",
  });
};

export const getDashboard = async (req, res) => {
  const users = await User.countDocuments();
  const vendors = await User.countDocuments({
    role: "vendor",
  });

  const products =
    await Product.countDocuments();

  const orders =
    await Order.countDocuments();

  res.json({
    users,
    vendors,
    products,
    orders,
  });
};

export const getUsers = async (req, res) => {
  const users = await User.find();

  res.json(users);
};