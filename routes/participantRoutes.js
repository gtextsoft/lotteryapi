import express from "express";
import Participant from "../models/Participant.js";

const router = express.Router();

// Middleware to protect route with API key
router.use((req, res, next) => {
  const apiKey = req.headers["x-api-key"];
  if (apiKey !== process.env.API_KEY) {
    return res.status(403).json({ success: false, message: "Invalid API key" });
  }
  next();
});

// GET /api/v1/participant/random-winner
router.get("/random-winner", async (req, res) => {
  try {
    // Fetch a random participant who hasn’t won yet
    const winner = await Participant.aggregate([
      { $match: { has_won: false } },
      { $sample: { size: 1 } },
    ]);

    if (!winner.length) {
      return res.json({
        success: false,
        message: "No more participants left.",
      });
    }

    const selected = winner[0];

    // Mark winner as having won
    await Participant.findByIdAndUpdate(selected._id, { has_won: true });

    res.json({
      success: true,
      data: selected,
    });
  } catch (error) {
    console.error("Error selecting random winner:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error. Please try again later." });
  }
});

export default router;
