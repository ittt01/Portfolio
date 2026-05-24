import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["web-app", "landing-page", "portfolio"],
      required: true,
    },
    typeLabel: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    tags: [{ type: String }],
    icon: { type: String, default: "📊" },
    thumbVariant: {
      type: String,
      enum: ["teal", "amber", "violet"],
      default: "teal",
    },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
