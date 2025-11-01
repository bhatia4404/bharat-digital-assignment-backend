import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import districtRoutes from "./routes/districtRoutes.js";

// Load environment variables (like PORT)
dotenv.config();

// Create the express app
const app = express();

// --- Middlewares ---

// Enable CORS for all routes, so your React app (on localhost:3000) can call it
app.use(cors());

// Enable Express to parse JSON bodies in requests
app.use(express.json());

// --- Routes ---
// All your API routes will be prefixed with /api
app.use("/api", districtRoutes);

// Simple health check route
app.get("/", (req, res) => {
  res.send("MGNREGA Backend is running!");
});

export default app;
