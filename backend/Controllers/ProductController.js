import Product from "../model/Product.js";
import Category from "../model/Category.js";

// ADD product (Admin)
export const addProduct = async (req, res) => {
  try {
    const { name, description, price, categoryId, images, stock, status, specifications } = req.body;

    // Verify category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(400).json({ message: "Category not found" });
    }

    const product = await Product.create({
      name,
      description: description || "",
      price,
      categoryId,
      images: images || [],
      stock: stock || 0,
      status: status || "active",
      specifications: specifications || {},
    });

    const populatedProduct = await Product.findById(product._id).populate("categoryId", "name");
    res.json(populatedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET products (Client + Admin)
export const getProducts = async (req, res) => {
  try {
    const { categoryId, status } = req.query;
    
    let query = {};
    if (categoryId) {
      query.categoryId = categoryId;
    }
    if (status) {
      query.status = status;
    }

    const products = await Product.find(query)
      .populate("categoryId", "name")
      .sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("categoryId", "name");
    
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE product
export const updateProduct = async (req, res) => {
  try {
    const { name, description, price, categoryId, images, stock, status, specifications } = req.body;

    // If categoryId is provided, verify it exists
    if (categoryId) {
      const category = await Category.findById(categoryId);
      if (!category) {
        return res.status(400).json({ message: "Category not found" });
      }
    }

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (price !== undefined) updateData.price = price;
    if (categoryId !== undefined) updateData.categoryId = categoryId;
    if (images !== undefined) updateData.images = images;
    if (stock !== undefined) updateData.stock = stock;
    if (status !== undefined) updateData.status = status;
    if (specifications !== undefined) updateData.specifications = specifications;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).populate("categoryId", "name");

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
