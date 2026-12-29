import mongoose, { Schema } from "mongoose";

const AuditLogSchema = new Schema({
  admin: { type: Schema.Types.ObjectId, ref: "Admin" },
  adminEmail: String,
  action: { type: String, required: true },
  entityType: String,
  entityId: String,
  metadata: Schema.Types.Mixed,
  ipAddress: String,
}, { timestamps: true });
export const AuditLog = mongoose.models.AuditLog || mongoose.model("AuditLog", AuditLogSchema);
