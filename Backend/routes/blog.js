import express from "express";
import Blog from "../models/Blog.js";

const router = express.Router();

// GET latest blogs from MongoDB
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 }).limit(10); // latest 10
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST blogs (store latest search results)
router.post("/", async (req, res) => {
  try {
    const { blogs } = req.body;
    if (!blogs || blogs.length === 0) {
      return res.status(400).json({ message: "No blogs provided" });
    }

    // Optionally clear old blogs if you want only latest search stored
    await Blog.deleteMany({});

    const savedBlogs = await Blog.insertMany(
      blogs.map((b) => ({
        title: b.title,
        description: b.description,
        url: b.url,
        urlToImage: b.urlToImage,
        publishedAt: b.publishedAt,
        content: b.content,
      }))
    );

    res.json({ message: "Blogs saved ✅", savedBlogs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
