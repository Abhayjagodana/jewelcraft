import express from "express";
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
  getOrderStats,
} from "../Controllers/OrderController.js";

const router = express.Router();

router.post("/", createOrder);           // client
router.get("/", getOrders);              // admin
router.get("/stats", getOrderStats);     // admin
router.get("/:id", getOrderById);        // admin
router.put("/:id", updateOrderStatus);  // admin
router.delete("/:id", deleteOrder);     // admin

export default router;
