import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema(
  {
    period: { type: String, required: true },
    title: { type: String, required: true },
    organization: { type: String, required: true },
    description: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Experience", experienceSchema);
