import express from "express";
import reviewRoutes from "./routes/reviews.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("📚 Advanced Book Review API is running successfully!");
});

app.use("/api", reviewRoutes);

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
