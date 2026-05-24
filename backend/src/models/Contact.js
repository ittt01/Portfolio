import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    email: { type: String, required: true },
    linkedin: { type: String, required: true },
    github: { type: String, required: true },
    heading: { type: String, default: "พร้อมคุยเรื่องโปรเจกต์ใหม่" },
    subtext: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);
