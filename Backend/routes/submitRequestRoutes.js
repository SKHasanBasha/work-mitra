import express from "express";
import Request from "../models/SubmitRequest.js";

const router = express.Router();

// Create new request
router.post("/", async (req, res) => {
  try {
    const newRequest = await Request.create(req.body);
    res.json(newRequest);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all requests
router.get("/", async (req, res) => {
  try {
    const requests = await Request.find();
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
