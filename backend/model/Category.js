import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      trim: true,
      minlength: [2, "Category name must be at least 2 characters"],
      maxlength: [100, "Category name cannot exceed 100 characters"],
    },
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null
    },
    description: {
      type: String,
      default: "",
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    image: {
      type: String,
      default: "",
      validate: {
        validator: function(v) {
          if (!v) return true; // Empty is allowed
          return /^https?:\/\/.+/.test(v);
        },
        message: "Image must be a valid URL"
      }
    }
  },
  { timestamps: true }
);

// Compound index: name should be unique per parent (same name can exist in different parent categories)
categorySchema.index({ name: 1, parentId: 1 }, { unique: true });

// Index for parentId to improve query performance
categorySchema.index({ parentId: 1 });

export default mongoose.model("Category", categorySchema);
