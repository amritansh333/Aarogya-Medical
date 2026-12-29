import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { Pharmacy } from "../src/models/Pharmacy";
import { Pharmacist } from "../src/models/Pharmacist";
import { Medicine } from "../src/models/Medicine";
import { Stock } from "../src/models/Stock";
import { StockHistory } from "../src/models/StockHistory";
import { Document } from "../src/models/Document";
import { Admin } from "../src/models/Admin";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not configured");

const seedMedicines = [
  ["Paracetamol","Paracetamol","500 mg","Tablets","500","Pain relief","Crocin"],
  ["Ibuprofen","Ibuprofen","400 mg","Tablets","400","Pain relief","Brufen"],
  ["Diclofenac Gel","Diclofenac","30 g","Gel","30 g","Pain relief","Voveran"],
  ["Cetirizine","Cetirizine","10 mg","Tablets","100","Allergy","Cetzine"],
  ["Levocetirizine","Levocetirizine","5 mg","Tablets","100","Allergy","Okacet"],
  ["Montelukast-Levocetirizine","Montelukast + Levocetirizine","10 mg","Tablets","100","Allergy","Montec LC"],
  ["Omeprazole","Omeprazole","20 mg","Capsules","100","Gastrointestinal","Omez"],
  ["Pantoprazole","Pantoprazole","40 mg","Tablets","100","Gastrointestinal","Pantocid"],
  ["Domperidone","Domperidone","10 mg","Tablets","100","Gastrointestinal","Domstal"],
  ["ORS Powder","Oral rehydration salts","21 g","Powder","100","ORS and electrolytes","Electral"],
  ["Vitamin C","Ascorbic acid","500 mg","Tablets","100","Vitamins","Celin"],
  ["Vitamin D3","Cholecalciferol","60000 IU","Capsules","100","Vitamins","Calcirol"],
  ["B-Complex","Vitamin B complex","-","Tablets","100","Vitamins","Becosules"],
  ["Calcium + Vitamin D3","Calcium carbonate + Cholecalciferol","-","Tablets","100","Vitamins","Shelcal"],
  ["Zinc Sulphate","Zinc sulphate","20 mg","Tablets","100","Vitamins","Zincovit"],
  ["Dextromethorphan Cough Syrup","Dextromethorphan","100 ml","Syrup","100","Cold and cough","Benadryl"],
  ["Cough Lozenge","Menthol + antitussive","2 mg","Lozenges","100","Cold and cough","Vicks"],
  ["Saline Nasal Spray","Sodium chloride","20 ml","Spray","100","Cold and cough","Nasivion"],
  ["Antiseptic Liquid","Chloroxylenol","100 ml","Liquid","100","First aid","Dettol"],
  ["Povidone-Iodine Solution","Povidone-iodine","100 ml","Solution","100","First aid","Betadine"],
  ["Cotton Roll","Absorbent cotton","100 g","Dressing","100","First aid","Generic"],
  ["Elastic Bandage","Stretch bandage","10 cm","Bandage","100","First aid","Generic"],
  ["Hand Sanitizer","Alcohol-based sanitizer","100 ml","Liquid","100","Personal care","Dettol"],
  ["Antiseptic Soap","Chloroxylenol soap","75 g","Soap","100","Personal care","Dettol"],
  ["Skin Moisturizer","Emollient cream","100 g","Cream","100","Personal care","Cetaphil"],
  ["Glucose Monitoring Strips","Glucose oxidase strips","50 strips","Strips","100","Diabetes care","Accu-Chek"],
  ["Metformin","Metformin","500 mg","Tablets","100","Diabetes care","Glycomet"],
  ["Blood Pressure Monitor","Digital blood pressure monitor","1 unit","Device","100","General healthcare","Omron"],
  ["Digital Thermometer","Digital thermometer","1 unit","Device","100","General healthcare","Dr. Morepen"],
  ["Steam Inhaler","Steam inhaler","1 unit","Device","100","General healthcare","Generic"],
  ["Loperamide","Loperamide","2 mg","Capsules","100","Gastrointestinal","Econorm"],
  ["Lactulose","Lactulose","100 ml","Syrup","100","Gastrointestinal","Duphalac"],
  ["Antacid Suspension","Aluminium hydroxide + Magnesium hydroxide","200 ml","Suspension","100","Gastrointestinal","Gelusil"],
  ["Cetirizine Syrup","Cetirizine","60 ml","Syrup","100","Allergy","Okacet"],
  ["Fexofenadine","Fexofenadine","120 mg","Tablets","100","Allergy","Allegra"],
  ["Loratadine","Loratadine","10 mg","Tablets","100","Allergy","Lorfast"],
  ["Cough Expectorant","Ambroxol + Guaifenesin","100 ml","Syrup","100","Cold and cough","Koflet"],
  ["Vitamin B12","Methylcobalamin","1500 mcg","Tablets","100","Vitamins","Nurokind"],
  ["Iron + Folic Acid","Ferrous sulphate + Folic acid","-","Tablets","100","Vitamins","Dexorange"],
  ["Aloe Vera Gel","Aloe vera","100 g","Gel","100","Personal care","Patanjali"],
];

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

async function main() {
  await mongoose.connect(uri!, { dbName: process.env.DATABASE_NAME || undefined });

  const pharmacy = await Pharmacy.findOneAndUpdate(
    { slug: "aarogya-medical-store" },
    {
      slug: "aarogya-medical-store", name: "Aarogya Medical Store",
      description: "A clearly marked demonstration community pharmacy profile.",
      address: "Main Market, Civil Lines, Mathura, Uttar Pradesh 281001",
      phone: "+91 98765 43210", whatsapp: "919876543210",
      email: "demo@example.com", ownerName: "Demonstration License Holder",
      licenseNumber: "UP-DL-DEMO-0001", licenseVerified: false,
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mathura+Uttar+Pradesh",
      businessHours: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map((day) => ({ day, open: "08:00", close: "22:00", closed: false })),
      facilities: ["Prescription dispensing", "OTC medicines", "Home delivery enquiry", "Basic first aid"],
      isDemo: process.env.PHARMACY_DATA_MODE !== "real",
    },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );

  await Pharmacist.findOneAndUpdate(
    { name: "Example Pharmacist" },
    { name: "Example Pharmacist", qualification: "Demonstration profile - qualification not verified", registrationNumber: "REG-DEMO-0001", registrationVerified: false, introduction: "This is placeholder pharmacist information used only for demonstration.", isDemo: true },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );
  await Document.updateOne(
    { title: "Demonstration document placeholder" },
    { title: "Demonstration document placeholder", type: "other", isPublic: false, isVerified: false, isDemo: true },
    { upsert: true },
  );

  let created = 0;
  let updated = 0;
  for (let index = 0; index < seedMedicines.length; index++) {
    const [name, genericName, strength, dosageForm, mrp, category, brand] = seedMedicines[index];
    const slug = slugify(`${brand}-${name}-${strength}`.replace(/[^a-z0-9]+/gi, "-"));
    const result = await Medicine.updateOne(
      { slug },
      { name, genericName, strength, dosageForm, packSize: "As labelled", mrp: Number(mrp) || undefined, category, brand, manufacturer: "Demonstration manufacturer", prescriptionRequired: false, isDemo: true, slug },
      { upsert: true, setDefaultsOnInsert: true },
    );
    if (result.upsertedCount) created++; else updated++;
    const medicine = await Medicine.findOne({ slug });
    if (!medicine) continue;
    const status = index % 7 === 0 ? "out_of_stock" : index % 5 === 0 ? "not_confirmed" : "available";
    const lastConfirmedAt = status === "not_confirmed" ? new Date(Date.now() - 20 * 86400000) : new Date();
    await Stock.findOneAndUpdate(
      { medicine: medicine._id },
      { medicine: medicine._id, status, lastConfirmedAt, isDemo: true },
      { upsert: true, setDefaultsOnInsert: true },
    );
    await StockHistory.updateOne(
      { medicine: medicine._id, confirmationType: "stock_update", confirmedByName: "Demonstration seed" },
      { medicine: medicine._id, status, confirmationType: "stock_update", confirmedByName: "Demonstration seed", isDemo: true },
      { upsert: true, setDefaultsOnInsert: true },
    );
  }

  if (process.env.ADMIN_BOOTSTRAP_EMAIL && process.env.ADMIN_BOOTSTRAP_PASSWORD) {
    const passwordHash = await bcrypt.hash(process.env.ADMIN_BOOTSTRAP_PASSWORD, 12);
    await Admin.updateOne(
      { email: process.env.ADMIN_BOOTSTRAP_EMAIL.toLowerCase() },
      { name: "Initial Administrator", email: process.env.ADMIN_BOOTSTRAP_EMAIL.toLowerCase(), passwordHash, role: "owner", active: true },
      { upsert: true, setDefaultsOnInsert: true },
    );
  }

  console.log(`Seed complete: ${created} medicines created, ${updated} updated. Pharmacy ID: ${pharmacy._id}.`);
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error("Database seed failed:", error instanceof Error ? error.message : "Unknown error");
  await mongoose.disconnect();
  process.exit(1);
});
