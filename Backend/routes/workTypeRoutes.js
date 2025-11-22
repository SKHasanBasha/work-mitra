import express from "express";
import WorkType from "../models/workType.js";


const router = express.Router();

// Get all work types
router.get("/", async (req, res) => {
  try {
    const types = await WorkType.find();
    res.json(types);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add a work type
router.post("/", async (req, res) => {
  try {
    const newType = await WorkType.create({ name: req.body.name });
    res.json(newType);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;