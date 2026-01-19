import express from "express";
import {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../Controllers/ProductController.js";

const router = express.Router();

router.post("/", addProduct);       // admin
router.get("/", getProducts);       // client + admin
router.get("/:id", getProductById); // client + admin
router.put("/:id", updateProduct);  // admin
router.delete("/:id", deleteProduct); // admin

export default router;
