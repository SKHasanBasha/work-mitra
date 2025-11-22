import express from "express";
import Worker from "../models/worker.js";

const router = express.Router();

// CREATE Worker
router.post("/", async (req, res) => {
  try {
    const worker = await Worker.create(req.body);
    res.json(worker);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET all workers
router.get("/", async (req, res) => {
  try {
    const workers = await Worker.find();
    res.json(workers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
