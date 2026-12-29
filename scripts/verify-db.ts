import "dotenv/config";
import mongoose from "mongoose";

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not configured");
  await mongoose.connect(uri, { dbName: process.env.DATABASE_NAME || undefined, serverSelectionTimeoutMS: 10000 });
  console.log("MongoDB connectivity verified.");
  await mongoose.disconnect();
}
main().catch((error) => {
  console.error("MongoDB verification failed:", error instanceof Error ? error.message : "Unknown error");
  process.exit(1);
});
