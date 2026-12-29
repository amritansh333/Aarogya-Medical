import mongoose, { Schema } from "mongoose";

const StockHistorySchema = new Schema({
  medicine: { type: Schema.Types.ObjectId, ref: "Medicine" },
  status: { type: String, enum: ["available", "out_of_stock", "not_confirmed"] },
  quantity: Number,
  confirmationType: { type: String, enum: ["no_changes", "stock_update"], required: true },
  confirmedBy: { type: Schema.Types.ObjectId, ref: "Admin" },
  confirmedByName: String,
  isDemo: { type: Boolean, default: true },
}, { timestamps: true });

export const StockHistory = mongoose.models.StockHistory || mongoose.model("StockHistory", StockHistorySchema);
