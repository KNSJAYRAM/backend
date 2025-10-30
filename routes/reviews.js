import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();

// To get the correct path for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to reviews.json
const filePath = path.join(__dirname, "../data/reviews.json");

// ✅ GET all reviews
router.get("/reviews", async (req, res) => {
  try {
    const data = await fs.promises.readFile(filePath, "utf-8");
    const reviews = JSON.parse(data);
    res.json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to read reviews" });
  }
});

// ✅ PUT: Update review by ID
router.put("/reviews/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Read file
    const data = await fs.promises.readFile(filePath, "utf-8");
    const reviews = JSON.parse(data);

    // Find review index (string or number match)
    const reviewIndex = reviews.findIndex((r) => r.id == id);

    if (reviewIndex === -1) {
      return res.status(404).json({ error: "Review not found" });
    }

    // Merge old + new data
    reviews[reviewIndex] = { ...reviews[reviewIndex], ...req.body };

    // Save updated list
    await fs.promises.writeFile(filePath, JSON.stringify(reviews, null, 2));

    res.json({
      message: "Review updated successfully",
      review: reviews[reviewIndex],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update review" });
  }
});

export default router;
