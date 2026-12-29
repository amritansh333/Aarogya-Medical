import mongoose, { Schema, InferSchemaType } from "mongoose";

const MedicineSchema = new Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
  brand: { type: String, required: true },
  genericName: { type: String, required: true },
  manufacturer: { type: String, required: true },
  strength: String,
  dosageForm: { type: String, required: true },
  packSize: String,
  category: { type: String, required: true, index: true },
  mrp: Number,
  prescriptionRequired: { type: Boolean, default: false },
  isDemo: { type: Boolean, default: true, index: true },
}, { timestamps: true });

MedicineSchema.index({ name: "text", brand: "text", genericName: "text", strength: "text", dosageForm: "text" });
export type IMedicine = InferSchemaType<typeof MedicineSchema>;
export const Medicine = mongoose.models.Medicine || mongoose.model("Medicine", MedicineSchema);
