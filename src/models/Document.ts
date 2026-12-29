import mongoose, { Schema } from "mongoose";

const DocumentSchema = new Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ["drug_license", "pharmacy_registration", "certificate", "other"], required: true },
  fileUrl: String,
  isPublic: { type: Boolean, default: false },
  isVerified: { type: Boolean, default: false },
  isDemo: { type: Boolean, default: true },
}, { timestamps: true });
export const Document = mongoose.models.Document || mongoose.model("Document", DocumentSchema);
