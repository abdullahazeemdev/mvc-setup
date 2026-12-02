import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/authroutes.js";
import connectDB from "./db/db.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.get("/api/health", (req, res) => {
  try {
    res.status(200).json({
      status: "true",
      message: "health is good",
    });
  } catch (error) {
    res.status(400).json({
      status: "false",
      message: error.message,
    });
  }
});

// authentication

app.use("/api/auth", authRoutes);

// all users

app.use("/api/users", userRoutes)

app.listen(PORT, () => {
  console.log(`server is listning on port ${PORT}`);
  connectDB();
});
