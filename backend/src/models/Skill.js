import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
  {
    code: { type: String, required: true },
    title: { type: String, required: true },
    items: [{ type: String }],
    progress: [
      {
        label: String,
        percent: { type: Number, min: 0, max: 100 },
      },
    ],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Skill", skillSchema);
