// =========================================
// CREATE PRODUCT

import Product from "../model/productmodel.js";
import cloudinary from "../config/cloudinary.js";

// =========================================
export const createProduct = async (req, res) => {
  try {
    const {
      title,
      author,
      description,
      brand,
      category,
      price,
      discountPrice,
      stock,
      isPublished,
    } = req.body;

    // Validation
    if (
      !title ||
      !author ||
      !description ||
      !category ||
      !price
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    // Upload Images To Cloudinary
    let uploadedImages = [];

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {

        console.log(file);

        const base64 = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;

        const result = await cloudinary.uploader.upload_stream(
          base64,
          {
            folder: "products",
          }
        );


        uploadedImages.push(result.secure_url);
      }
    }

    // Create Product
    const product = await Product.create({
      title,
      author,
      description,
      brand,
      category,
      price,
      discountPrice,
      stock,
      images: uploadedImages,
      isPublished,
      vendor: req.vendor._id,
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.log("Create Product Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================
// GET ALL PRODUCTS
// =========================================
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate(
        "vendor",
        "name businessName email"
      )
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    console.log("Get Products Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================
// GET SINGLE PRODUCT
// =========================================
export const getSingleProduct = async (
  req,
  res
) => {
  try {
    const product = await Product.findById(
      req.params.id
    ).populate(
      "vendor",
      "name businessName email"
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    console.log(
      "Get Single Product Error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================
// UPDATE PRODUCT
// =========================================
export const updateProduct = async (
  req,
  res
) => {
  try {
    let product = await Product.findById(
      req.params.id
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Only Owner Vendor Can Update
    if (
      product.vendor.toString() !==
      req.vendor._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized",
      });
    }

    let uploadedImages = product.images;

    // Upload New Images
    if (req.files && req.files.length > 0) {
      uploadedImages = [];

      for (const file of req.files) {
        const base64 = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;

        const result = await cloudinary.uploader.upload_stream(
          base64,
          {
            folder: "products",
          }
        );

        uploadedImages.push(result.secure_url);
      }
    }

    product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        images: uploadedImages,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.log("Update Product Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================
// DELETE PRODUCT
// =========================================
export const deleteProduct = async (
  req,
  res
) => {
  try {
    const product = await Product.findById(
      req.params.id
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Vendor Owner OR Admin Can Delete
    const isVendorOwner =
      req.vendor &&
      product.vendor.toString() ===
        req.vendor._id.toString();

    const isAdmin = req.admin;

    if (!isVendorOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized",
      });
    }

    await product.deleteOne();

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.log("Delete Product Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

