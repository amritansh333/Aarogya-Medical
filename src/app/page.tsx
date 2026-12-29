import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, Clock3, Cross, MapPin, MessageCircle, Phone, ShieldCheck, Stethoscope } from "lucide-react";
import { demoPharmacy } from "@/content/demo-pharmacy";
import { connectToDatabase } from "@/lib/mongodb";
import { Medicine } from "@/models/Medicine";
import { Stock } from "@/models/Stock";

export default async function Home() {
  await connection();
  type FeaturedMedicine = { name: string; category: string; status: string; slug?: string };
  let featured: FeaturedMedicine[] = demoPharmacy.featuredMedicines;
  try {
    await connectToDatabase();
    const medicines = await Medicine.find({}).sort({ updatedAt: -1 }).limit(8).lean();
    if (medicines?.length) {
      const ids = medicines.map((item) => item._id);
      const stocks = await Stock.find({ medicine: { $in: ids } }).lean();
      const stockMap = new Map(stocks.map((stock) => [String(stock.medicine), stock.status]));
      featured = medicines.slice(0, 4).map((item) => ({
        name: `${item.name}${item.strength ? ` ${item.strength}` : ""}`,
        category: item.category,
        status: stockMap.get(String(item._id)) === "available" ? "Available" : stockMap.get(String(item._id)) === "out_of_stock" ? "Out of stock" : "Not confirmed",
        slug: item.slug,
      }));
    }
  } catch {
    // The demo fallback keeps the public experience usable if MongoDB is temporarily unavailable.
  }

  const phoneHref = `tel:${demoPharmacy.phone.replace(/\s/g, "")}`;
  const whatsappHref = `https://wa.me/${demoPharmacy.whatsapp}`;
  return (
    <main>
      <section className="relative overflow-hidden border-b border-emerald-100 bg-[#f4faf7]">
        <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl" />
        <div className="absolute left-[48%] top-20 h-32 w-32 rounded-full border border-emerald-100" />
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.12fr_.88fr] lg:px-10 lg:py-20">
          <div className="reveal relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-xs font-bold text-emerald-800 shadow-sm">
              <ShieldCheck className="h-4 w-4" /> Demonstration data - not verified pharmacy information
            </div>
            <p className="mt-7 text-sm font-bold uppercase tracking-[0.16em] text-emerald-700">Community pharmacy</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-[1.07] tracking-tight text-[#10233e] sm:text-5xl lg:text-[4.25rem]">
              Your trusted local <span className="text-emerald-700">medical store.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">Search essential medicines and check clearly labelled availability before visiting our pharmacy.</p>
            <form action="/medicines" className="mt-8 max-w-2xl" role="search">
              <label htmlFor="medicine-search" className="sr-only">Search medicines</label>
              <div className="group flex rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_16px_45px_rgba(16,35,62,.10)] transition focus-within:border-emerald-400 focus-within:ring-4 focus-within:ring-emerald-100">
                <input id="medicine-search" name="q" type="search" placeholder="Medicine, brand or generic name" className="min-w-0 flex-1 px-4 text-sm outline-none placeholder:text-slate-400 sm:text-base" />
                <button type="submit" className="inline-flex h-12 items-center gap-2 rounded-xl bg-emerald-700 px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-emerald-800 active:translate-y-0">
                  <span className="hidden sm:inline">Search</span><ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </form>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#10233e] px-5 text-sm font-bold text-white transition hover:-translate-y-0.5"><Phone className="h-4 w-4" />Call pharmacy</a>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-emerald-200 bg-white px-5 text-sm font-bold text-emerald-800 transition hover:border-emerald-400"><MessageCircle className="h-4 w-4" />WhatsApp</a>
            </div>
          </div>

          <aside className="reveal reveal-delay relative self-center">
            <div className="surface relative rounded-[2rem] p-6 sm:p-8">
              <div className="absolute -right-4 -top-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-xl"><Cross className="h-7 w-7" /></div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><Stethoscope className="h-7 w-7" /></div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800"><span className="h-2 w-2 rounded-full bg-emerald-500" />Open today</span>
              </div>
              <p className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Today&apos;s hours</p>
              <p className="mt-2 text-2xl font-bold text-[#10233e]">{demoPharmacy.openingHours}</p>
              <div className="my-6 h-px bg-slate-100" />
              <div className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" /><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Visit us</p><p className="mt-2 text-sm leading-6 text-slate-700">{demoPharmacy.address}</p><a href={demoPharmacy.mapsUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-emerald-800">Get directions<ArrowRight className="h-4 w-4" /></a></div></div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
        <div className="grid gap-4 md:grid-cols-3">
          {[{label:"Registered pharmacist",value:demoPharmacy.pharmacistName,Icon:Stethoscope},{label:"Drug licence",value:demoPharmacy.licenseNumber,Icon:ShieldCheck},{label:"Last stock confirmation",value:demoPharmacy.lastConfirmedLabel,Icon:Clock3}].map(({label,value,Icon}) => (
            <div key={label} className="surface rounded-2xl p-5">
              <div className="flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon className="h-5 w-5" /></div><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">{label}</p><p className="mt-1 text-sm font-bold text-[#10233e]">{value}</p></div></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10">
        <div className="mb-6 flex items-end justify-between gap-4"><div><p className="text-sm font-bold text-emerald-700">Availability</p><h2 className="mt-1 text-3xl font-bold tracking-tight text-[#10233e]">Frequently needed medicines</h2></div><Link href="/medicines" className="hidden items-center gap-2 text-sm font-bold text-emerald-800 sm:inline-flex">View all<ArrowRight className="h-4 w-4" /></Link></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((medicine) => (
            <article key={medicine.name} className="surface group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-200">
              <div className="flex items-start justify-between gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-slate-400 transition group-hover:bg-emerald-50 group-hover:text-emerald-700"><Cross className="h-5 w-5" /></div><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${medicine.status === "Available" ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-600"}`}>{medicine.status}</span></div>
              <h3 className="mt-5 font-bold text-[#10233e]">{medicine.name}</h3><p className="mt-1 text-sm text-slate-500">{medicine.category}</p>
              <a href={medicine.slug ? `/medicines/${medicine.slug}` : "/medicines"} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-emerald-800">View details<ArrowRight className="h-4 w-4" /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div><p className="text-sm font-bold text-emerald-700">How it works</p><h2 className="mt-2 text-3xl font-bold text-[#10233e]">Check availability with confidence.</h2><p className="mt-4 max-w-xl text-base leading-7 text-slate-600">Search the medicine, review the information, and confirm directly with the pharmacy. Stock can change throughout the day.</p></div>
          <div className="grid gap-3 sm:grid-cols-3">{[["01","Search","Name, brand or strength"],["02","Review","Check freshness"],["03","Confirm","Call before visiting"]].map(([step,title,body]) => <div key={step} className="rounded-2xl border border-slate-200 p-5"><p className="text-xs font-bold text-emerald-700">{step}</p><h3 className="mt-3 font-bold text-[#10233e]">{title}</h3><p className="mt-2 text-sm text-slate-500">{body}</p></div>)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#10233e] px-6 py-10 text-white sm:px-10 lg:px-14"><div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" /><div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between"><div><p className="text-sm font-bold text-emerald-300">Need something specific?</p><h2 className="mt-2 text-3xl font-bold">Call the pharmacy directly.</h2></div><a href={phoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-[#10233e]"><Phone className="h-4 w-4" />Call now</a></div></div>
      </section>
    </main>
  );
}
