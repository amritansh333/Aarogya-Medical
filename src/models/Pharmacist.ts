import mongoose, { Schema } from "mongoose";

const PharmacistSchema = new Schema({
  name: { type: String, required: true },
  qualification: String,
  registrationNumber: String,
  registrationVerified: { type: Boolean, default: false },
  photoUrl: String,
  introduction: String,
  isDemo: { type: Boolean, default: true },
}, { timestamps: true });
export const Pharmacist = mongoose.models.Pharmacist || mongoose.model("Pharmacist", PharmacistSchema);
