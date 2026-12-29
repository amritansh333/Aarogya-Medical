import mongoose, { Schema, InferSchemaType } from "mongoose";

const StockSchema = new Schema({
  medicine: { type: Schema.Types.ObjectId, ref: "Medicine", required: true, unique: true, index: true },
  status: { type: String, enum: ["available", "out_of_stock", "not_confirmed"], required: true },
  quantity: { type: Number, min: 0 },
  lastConfirmedAt: Date,
  confirmedBy: { type: Schema.Types.ObjectId, ref: "Admin" },
  isDemo: { type: Boolean, default: true },
}, { timestamps: true });

export type IStock = InferSchemaType<typeof StockSchema>;
export const Stock = mongoose.models.Stock || mongoose.model("Stock", StockSchema);
