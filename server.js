import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRouter from "./routes/userRoutes.js";

dotenv.config();

mongoose
  .connect(process.env.DATABASE_URL)
  .then(() => console.log("MongoDB Connected ✅!"))
  .catch((e) => console.log("❌", e));

const app = express();
app.use(express.json());

app.use("/api/users", userRouter);

app.listen(process.env.PORT, () =>
  console.log("Server Running on PORT: ", process.env.PORT),
);
