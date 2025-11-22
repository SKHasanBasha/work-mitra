import mongoose from "mongoose";

const workTypeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("WorkType", workTypeSchema);
