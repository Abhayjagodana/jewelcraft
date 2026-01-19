import express from "express";
import {
  addCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
} from "../Controllers/CategoryControlles.js";

const router = express.Router();

router.post("/", addCategory);       // admin
router.get("/", getCategories);      // client + admin - MUST come before /:id
router.get("/:id", getCategoryById); // client + admin
router.put("/:id", updateCategory);  // admin
router.delete("/:id", deleteCategory); // admin

export default router;
