import dotenv from "dotenv";
dotenv.config();

export default function auth(req, res, next) {
  const apiKey = req.headers["x-api-key"];
  if (!apiKey) return res.status(401).json({ error: "API key required" });
  req.user = apiKey;
  req.apiKey = apiKey;
  next();
}