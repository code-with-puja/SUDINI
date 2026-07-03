import Category from "../model/categorymodel.js";
// =========================================
// CREATE CATEGORY
// =========================================
export const createCategory = async (req, res) => {
  try {
    const { name, description, isActive } = req.body;

    // Validation
    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    // Check Existing Category
    const existingCategory = await Category.findOne({
      name,
    });

    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: "Category already exists",
      });
    }

    // Create Category
    const category = await Category.create({
      name,
      description,
      isActive,
      vendor: req.vendor._id,
    });

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      category,
    });
  } catch (error) {
    console.log("Create Category Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================
// GET ALL CATEGORIES
// =========================================
export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find()
      .populate("vendor", "name businessName email")
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      categories,
    });
  } catch (error) {
    console.log("Get Categories Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================
// GET SINGLE CATEGORY
// =========================================
export const getSingleCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id).populate(
      "vendor",
      "name businessName email",
    );

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      success: true,
      category,
    });
  } catch (error) {
    console.log("Get Single Category Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================
// UPDATE CATEGORY
// =========================================
export const updateCategory = async (req, res) => {
  try {
    let category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Only Owner Vendor Can Update
    if (category.vendor.toString() !== req.vendor._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized",
      });
    }

    category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      category,
    });
  } catch (error) {
    console.log("Update Category Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================
// DELETE CATEGORY
// =========================================
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Only Owner Vendor Can Delete
    if (category.vendor.toString() !== req.vendor._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized",
      });
    }

    await category.deleteOne();

    res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.log("Delete Category Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};