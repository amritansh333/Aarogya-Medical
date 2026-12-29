import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, PackageSearch, Search, SlidersHorizontal } from "lucide-react";
import { connectToDatabase } from "@/lib/mongodb";
import { Medicine } from "@/models/Medicine";
import { Stock } from "@/models/Stock";

export const metadata: Metadata = {
  title: "Medicine Directory",
  description: "Search medicine names and view clearly labelled stock freshness for Aarogya Medical in Kanpur.",
  alternates: { canonical: "/medicines" },
};

export default async function MedicinesPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string; status?: string }> }) {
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
    <main>
      <section className="border-b border-[#e2ebe5] bg-[#f7faf8]"><div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10"><p className="text-sm font-extrabold text-[#087f5b]">Medicine directory</p><h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#142b45] sm:text-5xl">Find a medicine.</h1><p className="mt-4 max-w-2xl leading-7 text-[#64756d]">Search the catalogue and confirm current availability directly with the pharmacy.</p></div></section>
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
        <form className="grid gap-3 rounded-[20px] border border-[#e2ebe5] bg-white p-3 shadow-[0_18px_50px_rgba(20,43,69,.06)] sm:grid-cols-[1fr_auto]">
          <div className="flex rounded-xl border border-[#dfe8e3] bg-white"><Search className="ml-3 h-5 w-5 shrink-0 self-center text-[#91a099]" /><label htmlFor="stock-search" className="sr-only">Search medicine stock</label><input id="stock-search" name="q" type="search" defaultValue={q} placeholder="Search medicine, brand or generic name" className="min-w-0 flex-1 px-3 py-3 text-sm outline-none placeholder:text-[#9aa79f]" /></div>
          <button type="submit" className="min-h-12 rounded-xl bg-[#087f5b] px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#065f46]">Search</button>
        </form>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href="/medicines" className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-bold ${!params.status&&!params.category?"border-[#087f5b] bg-[#eaf7f1] text-[#087f5b]":"border-[#dfe8e3] bg-white text-[#718078]"}`}>All</Link>
          {["available","out_of_stock","not_confirmed"].map((status)=><Link key={status} href={`/medicines?status=${status}${q?`&q=${encodeURIComponent(q)}`:""}`} className="inline-flex min-h-11 items-center rounded-full border border-[#dfe8e3] bg-white px-4 text-sm font-bold text-[#718078]">{statusLabel(status)}</Link>)}
          {categories.slice(0,6).map((category)=><Link key={category} href={`/medicines?category=${encodeURIComponent(category)}${q?`&q=${encodeURIComponent(q)}`:""}`} className="inline-flex min-h-11 items-center rounded-full border border-[#dfe8e3] bg-white px-4 text-sm font-bold text-[#718078]">{category}</Link>)}
        </div>
        {medicines.length ? <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{medicines.map((medicine)=>{
          const stock=stockMap.get(String(medicine._id));
          return <article key={String(medicine._id)} className="group rounded-[20px] border border-[#e2ebe5] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#bfdaca] hover:shadow-[0_18px_45px_rgba(20,43,69,.08)]"><div className="flex items-start justify-between gap-3"><div><p className="text-xs font-extrabold text-[#087f5b]">{medicine.category}</p><h2 className="mt-2 font-extrabold text-[#142b45]">{medicine.name}</h2></div><span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${stock?.status==="available"?"bg-[#eaf7f1] text-[#087f5b]":"bg-[#f1f4f2] text-[#718078]"}`}>{statusLabel(stock?.status)}</span></div><p className="mt-4 text-sm text-[#718078]">{medicine.brand} · {medicine.genericName}</p><p className="mt-1 text-sm text-[#718078]">{medicine.strength||"Strength not specified"} · {medicine.dosageForm}</p>{stock?.lastConfirmedAt&&<p className="mt-3 text-xs text-[#91a099]">Last confirmed {new Date(stock.lastConfirmedAt).toLocaleDateString("en-IN")}</p>}<Link href={`/medicines/${medicine.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#087f5b]">View details<ArrowRight className="h-4 w-4" /></Link></article>;
        })}</div> : <div className="mt-7 rounded-[24px] border border-dashed border-[#dfe8e3] bg-white p-10 text-center"><PackageSearch className="mx-auto h-9 w-9 text-[#9aa79f]" /><p className="mt-4 font-extrabold text-[#142b45]">No matching medicines found</p><p className="mt-2 text-sm text-[#718078]">{q?"Try another name or clear the filters.":"Run the database seed command to populate demonstration medicines."}</p><Link href="/medicines" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#087f5b]"><SlidersHorizontal className="h-4 w-4" />Clear filters</Link></div>}
      </section>
    </main>
  );
}
