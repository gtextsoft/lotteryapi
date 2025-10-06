import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import participantRoutes from "./routes/participantRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Routes
app.use("/api/v1/participant", participantRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("🎉 Raffle Backend is running!");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
