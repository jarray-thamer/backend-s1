import express from "express";
import { createUser, getAllUsers } from "../controllers/userController.js";

const router = express.Router();

router.get("/get-all", getAllUsers);

router.post("/create", createUser);

export default router;
