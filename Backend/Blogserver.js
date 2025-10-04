import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import blogRoutes from "./routes/blog.js";
import contactRoutes from "./routes/contact.js";
import authroues from './routes/auth.js';
dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/contact", contactRoutes);
app.use("/blogs",blogRoutes);
app.use("/auth",authroues)
app.get("/", (req, res) => {
  res.send("hello world");
});

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("✅ MongoDB connected");
  app.listen(process.env.PORT || 5000, () =>
    console.log(`✅ Server running on http://localhost:${process.env.PORT || 5000}`)
  );
})
.catch(err => console.error("❌ DB Connection Error:", err));
