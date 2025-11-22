import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import workerRoutes from "./routes/workerRoutes.js";
import workTypeRoutes from "./routes/workTypeRoutes.js";
import submitRequestRoutes from "./routes/submitRequestRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";


dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/workers", workerRoutes);
app.use("/api/worktypes", workTypeRoutes);
app.use("/api/submitrequests", submitRequestRoutes);
app.use("/api/jobs", jobRoutes);


// Root Route
app.get("/", (req, res) => {
  res.send("Backend server is running!");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
