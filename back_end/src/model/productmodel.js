import mongoose from "mongoose";
import slugify from "slugify";

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Product title is required"],
      trim: true,
    },
    author: {
      type: String,
      required: true,
    },

    slug: {
      type: String,
      unique: true,
    },

    description: {
      type: String,
      required: [true, "Description is required"],
    },

    brand: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      required: [true, "Category is required"],
    },

    price: {
      type: Number,
      required: true,
    },

    discountPrice: {
      type: Number,
      default: 0,
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
    },

    images: [
      {
        type: String,
      },
    ],

    isPublished: {
      type: Boolean,
      default: true,
    },

    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Generate Slug
productSchema.pre("save", function () {
  if (this.title) {
    this.slug = slugify(this.title, {
      lower: true,
      strict: true,
    });
  }
});

const Product = mongoose.model("Product", productSchema);

export default Product;