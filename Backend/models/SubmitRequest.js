import mongoose from "mongoose";

const requestSchema = new mongoose.Schema(
  {
    workType: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    description: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Request", requestSchema);
