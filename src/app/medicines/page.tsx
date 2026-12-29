import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { connectToDatabase } from "@/lib/mongodb";
import { Medicine } from "@/models/Medicine";
import { Stock } from "@/models/Stock";

export const metadata: Metadata = {
  title: "Medicine Stock",
  description: "Search the pharmacy medicine list.",
};

export default async function MedicinesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; status?: string; sort?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const q = params.q?.trim() || "";
  let medicines: Array<{ _id: unknown; name: string; slug: string; brand: string; genericName: string; strength?: string; dosageForm: string; category: string; mrp?: number }> = [];
  let stocks: Array<{ medicine: unknown; status: string; lastConfirmedAt?: Date }> = [];
  try {
    await connectToDatabase();
    const filter: Record<string, unknown> = {};
    if (q) filter.$text = { $search: q };
    if (params.category) filter.category = params.category;
    medicines = await Medicine.find(filter).limit(60).lean() as typeof medicines;
    if (params.status) {
      const matchingStocks = await Stock.find({ status: params.status }).lean();
      const ids = new Set(matchingStocks.map((item) => String(item.medicine)));
      medicines = medicines.filter((item) => ids.has(String(item._id)));
      stocks = matchingStocks as typeof stocks;
    } else {
      stocks = await Stock.find({ medicine: { $in: medicines.map((item) => item._id) } }).lean() as typeof stocks;
    }
  } catch {
    medicines = [];
  }
  const stockMap = new Map(stocks.map((stock) => [String(stock.medicine), stock]));
  const categories = Array.from(new Set(medicines.map((item) => item.category))).sort();
  const statusLabel = (status?: string) => status === "available" ? "Available" : status === "out_of_stock" ? "Out of stock" : "Not confirmed";

  return (
    <main className="mx-auto min-h-[70vh] max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
      <div className="mb-7">
        <p className="text-sm font-bold text-emerald-700">Medicine directory</p>
        <h1 className="mt-1 text-3xl font-bold text-[#10233e] sm:text-4xl">Find a medicine</h1>
        <p className="mt-2 text-sm text-slate-500">Availability is sample information unless the pharmacy confirms and publishes current stock.</p>
      </div>
      <form className="surface grid gap-3 rounded-2xl p-3 sm:grid-cols-[1fr_auto]">
        <div className="flex rounded-xl border border-slate-200 bg-white">
          <Search className="ml-3 h-5 w-5 shrink-0 self-center text-slate-400" />
          <label htmlFor="stock-search" className="sr-only">Search medicine stock</label>
          <input id="stock-search" name="q" type="search" defaultValue={q} placeholder="Search medicine, brand or generic name" className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none" />
        </div>
        <button type="submit" className="min-h-12 rounded-xl bg-emerald-700 px-6 text-sm font-bold text-white transition hover:bg-emerald-800">Search</button>
      </form>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link href="/medicines" className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-bold text-slate-600">All</Link>
        {["available","out_of_stock","not_confirmed"].map((status) => <a key={status} href={`/medicines?status=${status}${q ? `&q=${encodeURIComponent(q)}` : ""}`} className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-bold text-slate-600">{statusLabel(status)}</a>)}
        {categories.slice(0, 6).map((category) => <a key={category} href={`/medicines?category=${encodeURIComponent(category)}${q ? `&q=${encodeURIComponent(q)}` : ""}`} className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-bold text-slate-600">{category}</a>)}
      </div>
      {medicines.length ? (
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {medicines.map((medicine) => {
            const stock = stockMap.get(String(medicine._id));
            return (
              <article key={String(medicine._id)} className="surface group rounded-2xl p-5 transition hover:-translate-y-1 hover:border-emerald-200">
                <div className="flex items-start justify-between gap-3"><div><p className="text-xs font-bold text-emerald-700">{medicine.category}</p><h2 className="mt-2 font-bold text-[#10233e]">{medicine.name}</h2></div><span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${stock?.status === "available" ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-600"}`}>{statusLabel(stock?.status)}</span></div>
                <p className="mt-3 text-sm text-slate-500">{medicine.brand} · {medicine.genericName}</p>
                <p className="mt-1 text-sm text-slate-500">{medicine.strength} · {medicine.dosageForm}</p>
                {stock?.lastConfirmedAt && <p className="mt-3 text-xs text-slate-400">Last confirmed {new Date(stock.lastConfirmedAt).toLocaleDateString("en-IN")}</p>}
                <Link href={`/medicines/${medicine.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-emerald-800">View details<ArrowRight className="h-4 w-4" /></Link>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><SlidersHorizontal className="mx-auto h-8 w-8 text-slate-300" /><p className="mt-3 font-bold text-[#10233e]">No matching medicines found</p><p className="mt-2 text-sm text-slate-500">{q ? "Try another name or clear the filters." : "Run the database seed command to populate demonstration medicines."}</p></div>
      )}
    </main>
  );
}
