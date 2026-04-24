import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/get-all", getAllProducts);
router.post("/create", createProduct);
router.get("/get/:id", getProductById);

export default router;
