import Category from "../model/Category.js";

// ADD category (Admin)
export const addCategory = async (req, res) => {
  try {
    const { name, parentId, description, image } = req.body;
    
    // Validate name
    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Category name is required" });
    }
    
    if (name.trim().length < 2) {
      return res.status(400).json({ message: "Category name must be at least 2 characters" });
    }
    
    // Convert empty string to null for parentId
    const finalParentId = parentId && parentId.trim() ? parentId : null;
    
    // If parentId is provided, verify it exists
    if (finalParentId) {
      try {
        const parent = await Category.findById(finalParentId);
        if (!parent) {
          return res.status(400).json({ message: "Parent category not found" });
        }
      } catch (dbError) {
        console.error("Database error checking parent:", dbError);
        return res.status(500).json({ message: "Database error while checking parent category" });
      }
    }
    
    // Check if category with same name and parent already exists
    try {
      const existingCategory = await Category.findOne({ 
        name: name.trim(), 
        parentId: finalParentId 
      });
      
      if (existingCategory) {
        return res.status(400).json({ 
          message: `Category "${name.trim()}" already exists${finalParentId ? " in this parent category" : ""}` 
        });
      }
    } catch (dbError) {
      console.error("Database error checking existing category:", dbError);
      return res.status(500).json({ message: "Database error while checking for existing category" });
    }
    
    // Create category
    let category;
    try {
      category = await Category.create({ 
        name: name.trim(), 
        parentId: finalParentId,
        description: description ? description.trim() : "",
        image: image ? image.trim() : ""
      });
    } catch (dbError) {
      console.error("Database error creating category:", dbError);
      if (dbError.code === 11000) {
        return res.status(400).json({ message: "Category name already exists in this parent category" });
      }
      return res.status(500).json({ message: "Database error while creating category" });
    }
    
    // Populate parent info before sending response
    try {
      const populatedCategory = await Category.findById(category._id).populate("parentId", "name");
      res.status(201).json(populatedCategory);
    } catch (dbError) {
      console.error("Database error populating category:", dbError);
      // Still return the category even if population fails
      res.status(201).json(category);
    }
  } catch (error) {
    console.error("Unexpected error in addCategory:", error);
    res.status(500).json({ 
      message: error.message || "An unexpected error occurred while creating the category" 
    });
  }
};

// GET categories (Client + Admin) - with parent category info
export const getCategories = async (req, res) => {
  try {
    const { parentId } = req.query;
    
    let query = {};
    if (parentId === "null" || parentId === null) {
      query = { parentId: null };
    } else if (parentId) {
      query = { parentId };
    }
    
    const categories = await Category.find(query)
      .populate("parentId", "name")
      .sort({ createdAt: -1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single category with subcategories
export const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id)
      .populate("parentId", "name");
    
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    
    // Get subcategories
    const subcategories = await Category.find({ parentId: category._id });
    
    res.json({ ...category.toObject(), subcategories });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE category
export const updateCategory = async (req, res) => {
  try {
    const { name, parentId, description, image } = req.body;
    
    // Validate name
    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Category name is required" });
    }
    
    if (name.trim().length < 2) {
      return res.status(400).json({ message: "Category name must be at least 2 characters" });
    }
    
    // Prevent setting parent to itself
    if (parentId === req.params.id) {
      return res.status(400).json({ message: "Category cannot be its own parent" });
    }
    
    // Convert empty string to null for parentId
    const finalParentId = parentId && parentId.trim() ? parentId : null;
    
    // If parentId is provided, verify it exists
    if (finalParentId) {
      const parent = await Category.findById(finalParentId);
      if (!parent) {
        return res.status(400).json({ message: "Parent category not found" });
      }
    }
    
    // Check if another category with same name and parent already exists (excluding current)
    const existingCategory = await Category.findOne({ 
      name: name.trim(), 
      parentId: finalParentId,
      _id: { $ne: req.params.id }
    });
    
    if (existingCategory) {
      return res.status(400).json({ 
        message: `Category "${name.trim()}" already exists${finalParentId ? " in this parent category" : ""}` 
      });
    }
    
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { 
        name: name.trim(), 
        parentId: finalParentId, 
        description: description ? description.trim() : "", 
        image: image ? image.trim() : "" 
      },
      { new: true, runValidators: true }
    ).populate("parentId", "name");
    
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    
    res.json(category);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Category name already exists in this parent category" });
    }
    res.status(400).json({ message: error.message });
  }
};

// DELETE category
export const deleteCategory = async (req, res) => {
  try {
    // Check if category has subcategories
    const subcategories = await Category.find({ parentId: req.params.id });
    if (subcategories.length > 0) {
      return res.status(400).json({ 
        message: "Cannot delete category with subcategories. Please delete subcategories first." 
      });
    }
    
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
