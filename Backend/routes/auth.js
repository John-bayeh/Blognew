import express from "express";
import mongoose from "mongoose";

const router = express.Router();

// Login schema
const loginSchema = new mongoose.Schema({
  name: String,
  email: String
}, { timestamps: true });

const Login = mongoose.model("Login", loginSchema);

// POST /auth
router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    const newLogin = new Login({ name, email });
    await newLogin.save();

    res.status(201).json({ message: "Login saved ✅", login: newLogin });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error saving login" });
  }
});

export default router;
