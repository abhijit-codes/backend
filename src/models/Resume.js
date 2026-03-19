import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    skills: [String],
    education: String,
    experience: String,
    downloads: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Resume", resumeSchema);