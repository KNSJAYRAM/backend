import express from "express";
import reviewRoutes from "./routes/reviews.js";

const app = express();
app.use(express.json());

// Base route
app.use("/api", reviewRoutes);

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
