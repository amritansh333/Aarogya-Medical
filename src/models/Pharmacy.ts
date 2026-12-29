import mongoose, { Schema, InferSchemaType } from "mongoose";

const BusinessHoursSchema = new Schema({
  day: { type: String, required: true },
  open: { type: String, default: "09:00" },
  close: { type: String, default: "21:00" },
  closed: { type: Boolean, default: false },
}, { _id: false });

const PharmacySchema = new Schema({
  slug: { type: String, required: true, unique: true, default: "aarogya-medical-store" },
  name: { type: String, required: true },
  description: String,
  address: { type: String, required: true },
  phone: { type: String, required: true },
  whatsapp: String,
  email: String,
  ownerName: String,
  licenseNumber: String,
  licenseVerified: { type: Boolean, default: false },
  licenseValidity: Date,
  mapsUrl: String,
  coordinates: { lat: Number, lng: Number },
  businessHours: [BusinessHoursSchema],
  facilities: [{ type: String }],
  isDemo: { type: Boolean, default: true },
}, { timestamps: true });

export type IPharmacy = InferSchemaType<typeof PharmacySchema>;
export const Pharmacy = mongoose.models.Pharmacy || mongoose.model("Pharmacy", PharmacySchema);
