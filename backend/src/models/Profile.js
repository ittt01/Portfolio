import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    title: { type: String, required: true },
    bio: { type: String, required: true },
    avatarInitials: { type: String, default: "PT" },
    eyebrow: { type: String, default: "Frontend Developer / UX Focused" },
    statusText: { type: String, default: "พร้อมรับงาน" },
    heroPhrases: [{ type: String }],
    heroText: { type: String },
    heroTags: [{ type: String }],
    techStack: [{ type: String }],
    stats: [
      {
        label: String,
        value: Number,
        suffix: { type: String, default: "" },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Profile", profileSchema);
