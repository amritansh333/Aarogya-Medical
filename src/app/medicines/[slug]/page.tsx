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
  const title = medicine ? `${medicine.name} ${medicine.strength || ""}`.trim() : "Medicine availability";
  return { title, description: medicine ? `Medicine information and clearly labelled availability for ${medicine.name} at Aarogya Medical.` : "Medicine information and availability.", alternates: { canonical: `/medicines/${slug}` } };
}

export default async function MedicineDetail({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  await connectToDatabase();
  const medicine = await Medicine.findOne({ slug }).lean();
  if (!medicine) return <main className="mx-auto max-w-3xl px-5 py-16 text-center"><h1 className="text-3xl font-extrabold text-[#142b45]">Medicine not found</h1><Link href="/medicines" className="mt-6 inline-flex min-h-11 items-center text-sm font-bold text-[#087f5b]">Back to medicines</Link></main>;
  const stock = await Stock.findOne({ medicine: medicine._id }).lean();
  const status = stock?.status === "available" ? "Available" : stock?.status === "out_of_stock" ? "Out of stock" : "Not confirmed";
  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-10 lg:py-16">
      <Link href="/medicines" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-slate-500"><ArrowLeft className="h-4 w-4" />All medicines</Link>
      <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_340px]">
        <article className="rounded-[28px] border border-[#e2ebe5] bg-white p-6 shadow-[0_18px_50px_rgba(20,43,69,.06)] sm:p-8"><p className="text-sm font-extrabold text-[#087f5b]">{medicine.category}</p><h1 className="mt-2 text-3xl font-extrabold text-[#142b45] sm:text-4xl">{medicine.name}{medicine.strength ? ` ${medicine.strength}` : ""}</h1><p className="mt-3 text-[#64756d]">{medicine.brand} · {medicine.genericName}</p><dl className="mt-8 grid gap-4 sm:grid-cols-2">{[["Manufacturer",medicine.manufacturer],["Strength",medicine.strength || "Not specified"],["Dosage form",medicine.dosageForm],["Pack size",medicine.packSize || "Not specified"],["Prescription",medicine.prescriptionRequired ? "Prescription required" : "Not marked as prescription-only"],["MRP",medicine.mrp ? `₹${medicine.mrp}` : "Not specified"]].map(([label,value]) => <div key={label} className="rounded-xl border border-[#e2ebe5] p-4"><dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#718078]">{label}</dt><dd className="mt-2 text-sm font-extrabold text-[#142b45]">{value}</dd></div>)}</dl></article>
        <aside className="h-fit rounded-[28px] border border-[#e2ebe5] bg-white p-6 shadow-[0_18px_50px_rgba(20,43,69,.06)]"><span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold ${stock?.status === "available" ? "bg-[#eaf7f1] text-[#087f5b]" : "bg-[#f1f4f2] text-[#718078]"}`}><CheckCircle2 className="h-4 w-4" />{status}</span><p className="mt-5 text-sm leading-6 text-[#64756d]">Availability can change. Call the pharmacy to confirm before visiting.</p>{stock?.lastConfirmedAt && <p className="mt-3 text-xs text-[#718078]">Last verified {new Date(stock.lastConfirmedAt).toLocaleDateString("en-IN")}</p>}<a href={`tel:${demoPharmacy.phone.replace(/\s/g, "")}`} className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#087f5b] px-5 text-sm font-bold text-white"><Phone className="h-4 w-4" />Call pharmacy</a></aside>
      </div>
    </main>
  );
}
