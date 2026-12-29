import mongoose, { Schema } from "mongoose";

const AdminSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ["owner", "pharmacist", "staff"], default: "staff" },
  active: { type: Boolean, default: true },
  lastLoginAt: Date,
}, { timestamps: true });
export const Admin = mongoose.models.Admin || mongoose.model("Admin", AdminSchema);
