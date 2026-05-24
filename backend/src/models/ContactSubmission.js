import mongoose from "mongoose";

const contactSubmissionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    subject: { type: String, trim: true },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true, collection: "contact_submissions" }
);

contactSubmissionSchema.index({ createdAt: -1 });

export default mongoose.model("ContactSubmission", contactSubmissionSchema);
