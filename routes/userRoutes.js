import express from "express";
import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "../controller/user-controller.js";

const router = express.Router();

router.post("/create", createUser);
router.put("/update/:id", updateUser);
router.delete("/delete/:id", deleteUser);
router.get("/get-all", getAllUsers);
router.get("/get/:id", getUserById);

export default router;

// 2500 row affected
