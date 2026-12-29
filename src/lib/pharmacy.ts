import { connectToDatabase } from "@/lib/mongodb";
import { Pharmacy } from "@/models/Pharmacy";

export async function getPublicPharmacy() {
  await connectToDatabase();
  const pharmacy = await Pharmacy.findOne({}).lean();
  if (pharmacy) return pharmacy;
  return null;
}
