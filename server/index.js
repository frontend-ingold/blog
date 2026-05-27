import express from "express";
import cors from "cors";
import { categories, posts } from "./data/posts.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "EditorialPro API" });
});

app.get("/api/posts", (req, res) => {
  const { category, q, featured, editorPick } = req.query;
  let result = [...posts];

  if (category && category !== "All") {
    result = result.filter((post) => post.category.toLowerCase() === category.toLowerCase());
  }

  if (q) {
    const term = q.toLowerCase();
    result = result.filter(
      (post) =>
        post.title.toLowerCase().includes(term) ||
        post.excerpt.toLowerCase().includes(term) ||
        post.tags.some((tag) => tag.toLowerCase().includes(term))
    );
  }

  if (featured === "true") {
    result = result.filter((post) => post.featured);
  }

  if (editorPick === "true") {
    result = result.filter((post) => post.editorPick);
  }

  res.json(result);
});

app.get("/api/posts/:slug", (req, res) => {
  const post = posts.find((item) => item.slug === req.params.slug);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  res.json(post);
});

app.get("/api/categories", (_req, res) => {
  res.json(categories);
});

app.post("/api/newsletter", (req, res) => {
  const { email } = req.body;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "A valid email address is required." });
  }

  res.status(201).json({
    message: "Subscription confirmed.",
    subscriber: { email, plan: "Weekly Briefing" }
  });
});

app.listen(PORT, () => {
  console.log(`EditorialPro API running on http://localhost:${PORT}`);
});
