import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react";
import Link from "next/link";
import { connectToDatabase } from "@/lib/mongodb";
import { Medicine } from "@/models/Medicine";
import { Stock } from "@/models/Stock";
import { demoPharmacy } from "@/content/demo-pharmacy";
import { connection } from "next/server";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  await connectToDatabase();
  const medicine = await Medicine.findOne({ slug }).lean();
  return { title: medicine ? `${medicine.name} ${medicine.strength || ""}`.trim() : "Medicine availability", description: medicine ? `Basic information and sample availability for ${medicine.name}.` : "Medicine information and availability." };
}

export default async function MedicineDetail({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  await connectToDatabase();
  const medicine = await Medicine.findOne({ slug }).lean();
  if (!medicine) return <main className="mx-auto max-w-3xl px-5 py-16 text-center"><h1 className="text-3xl font-bold">Medicine not found</h1><Link href="/medicines" className="mt-6 inline-flex text-sm font-bold text-emerald-700">Back to medicines</Link></main>;
  const stock = await Stock.findOne({ medicine: medicine._id }).lean();
  const status = stock?.status === "available" ? "Available" : stock?.status === "out_of_stock" ? "Out of stock" : "Not confirmed";
  return (
    <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:px-10 lg:py-16">
      <Link href="/medicines" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-slate-500"><ArrowLeft className="h-4 w-4" />All medicines</Link>
      <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_340px]">
        <article className="surface rounded-[2rem] p-6 sm:p-8"><p className="text-sm font-bold text-emerald-700">{medicine.category}</p><h1 className="mt-2 text-3xl font-bold text-[#10233e] sm:text-4xl">{medicine.name}{medicine.strength ? ` ${medicine.strength}` : ""}</h1><p className="mt-3 text-slate-600">{medicine.brand} · {medicine.genericName}</p><dl className="mt-8 grid gap-4 sm:grid-cols-2">{[["Manufacturer",medicine.manufacturer],["Strength",medicine.strength || "Not specified"],["Dosage form",medicine.dosageForm],["Pack size",medicine.packSize || "Not specified"],["Prescription",medicine.prescriptionRequired ? "Prescription required" : "Not marked as prescription-only"],["MRP",medicine.mrp ? `₹${medicine.mrp}` : "Not specified"]].map(([label,value]) => <div key={label} className="rounded-xl border border-slate-200 p-4"><dt className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">{label}</dt><dd className="mt-2 text-sm font-bold text-[#10233e]">{value}</dd></div>)}</dl></article>
        <aside className="surface h-fit rounded-[2rem] p-6"><span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold ${stock?.status === "available" ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-600"}`}><CheckCircle2 className="h-4 w-4" />{status}</span><p className="mt-5 text-sm leading-6 text-slate-600">Availability can change. Please call the pharmacy to confirm before visiting.</p>{stock?.lastConfirmedAt && <p className="mt-3 text-xs text-slate-400">Last verified {new Date(stock.lastConfirmedAt).toLocaleDateString("en-IN")}</p>}<a href={`tel:${demoPharmacy.phone.replace(/\s/g, "")}`} className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 text-sm font-bold text-white"><Phone className="h-4 w-4" />Call pharmacy</a></aside>
      </div>
    </main>
  );
}
