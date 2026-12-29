import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, Clock3, Cross, MapPin, MessageCircle, Phone, Search, ShieldCheck, Stethoscope } from "lucide-react";
import { Reveal } from "@/components/public/Reveal";
import { demoPharmacy } from "@/content/demo-pharmacy";
import { connectToDatabase } from "@/lib/mongodb";
import { Medicine } from "@/models/Medicine";
import { Stock } from "@/models/Stock";

export const metadata: Metadata = {
  title: "Pharmacy in Kanpur",
  description: "Search medicine information, check stock labels and contact Aarogya Medical in Kanpur, Uttar Pradesh.",
};

type FeaturedMedicine = { name: string; category: string; status: string; slug?: string };

export default async function Home() {
  await connection();
  let featured: FeaturedMedicine[] = demoPharmacy.featuredMedicines;

  try {
    await connectToDatabase();
    const medicines = await Medicine.find({}).sort({ updatedAt: -1 }).limit(8).lean();
    if (medicines.length) {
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
    // Demo catalogue remains usable if MongoDB is temporarily unavailable.
  }

  const phoneHref = demoPharmacy.phone ? `tel:${demoPharmacy.phone.replace(/\s/g, "")}` : null;
  const whatsappHref = demoPharmacy.whatsapp ? `https://wa.me/${demoPharmacy.whatsapp}` : null;

  return (
    <main>
      <section className="relative isolate overflow-hidden border-b border-[#e2ebe5] bg-[#f7faf8]">
        <div className="hero-grid absolute inset-0 opacity-55" />
        <div className="absolute -right-32 -top-28 h-[430px] w-[430px] rounded-full bg-[#dff3e9] blur-[80px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:px-10 lg:py-20">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#dfe8e3] bg-white/90 px-3.5 py-2 text-xs font-bold text-[#718078] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#087f5b]" />Community care · Kanpur, Uttar Pradesh
            </div>
            <p className="mt-7 text-sm font-extrabold text-[#087f5b]">Neighbourhood pharmacy</p>
            <h1 className="mt-3 max-w-3xl text-[44px] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#142b45] sm:text-[58px] lg:text-[72px]">
              Your neighbourhood pharmacy.
              <span className="mt-1 block text-[#087f5b]">Care you can count on.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#64756d] sm:text-lg">Find medicine availability and essential pharmacy information before you visit.</p>
            <form action="/medicines" className="mt-8 max-w-2xl" role="search">
              <label htmlFor="medicine-search" className="sr-only">Search medicines</label>
              <div className="flex rounded-2xl border border-[#dfe8e3] bg-white p-2 shadow-[0_18px_55px_rgba(16,59,50,.10)] transition focus-within:border-[#087f5b] focus-within:ring-4 focus-within:ring-[#dff3e9]">
                <Search className="ml-3 h-5 w-5 shrink-0 self-center text-[#91a099]" />
                <input id="medicine-search" name="q" type="search" placeholder="Medicine, brand or generic name" className="min-w-0 flex-1 px-3 text-sm text-[#142b45] outline-none placeholder:text-[#9aa79f] sm:text-base" />
                <button type="submit" className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#087f5b] px-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#065f46] active:translate-y-0 sm:px-5"><span className="hidden sm:inline">Search</span><ArrowRight className="h-5 w-5" /></button>
              </div>
            </form>
            <div className="mt-5 flex flex-wrap gap-3">
              {phoneHref && <a href={phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#142b45] px-5 text-sm font-bold text-white transition hover:-translate-y-0.5"><Phone className="h-4 w-4" />Call pharmacy</a>}
              {whatsappHref && <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#dfe8e3] bg-white px-5 text-sm font-bold text-[#087f5b] transition hover:border-[#087f5b]"><MessageCircle className="h-4 w-4" />WhatsApp</a>}
              <Link href="/medicines" className="inline-flex min-h-12 items-center gap-2 px-2 text-sm font-bold text-[#142b45]">Explore medicines<ArrowRight className="h-4 w-4" /></Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="relative">
            <div className="relative mx-auto max-w-[520px]">
              <div className="absolute -left-5 top-12 h-24 w-24 rounded-full border border-[#bfdaca] bg-white/40" />
              <div className="absolute -right-5 bottom-16 h-36 w-36 rounded-full bg-[#087f5b]/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[32px] border border-white/80 bg-white p-3 shadow-[0_26px_80px_rgba(16,59,50,.16)]">
                <div className="relative h-[420px] overflow-hidden rounded-[24px] sm:h-[500px]">
                  <Image src="/assets/pharmacy-interior.jpg" alt="Illustrative view of a pharmacy interior" fill priority sizes="(max-width: 1024px) 100vw, 44vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#103b32]/45 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/60 bg-white/92 p-4 backdrop-blur-md">
                    <div className="flex items-start justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#718078]">Today&apos;s pharmacy details</p><p className="mt-1.5 font-bold text-[#142b45]">{demoPharmacy.openingHours}</p></div><span className="rounded-full bg-[#eaf7f1] px-3 py-1.5 text-xs font-bold text-[#087f5b]">Call to confirm</span></div>
                  </div>
                </div>
              </div>
              <div className="absolute -left-3 top-24 rounded-2xl border border-[#e2ebe5] bg-white p-3 shadow-[0_18px_45px_rgba(20,43,69,.12)] sm:-left-10">
                <div className="flex items-center gap-2.5"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eaf7f1] text-[#087f5b]"><ShieldCheck className="h-5 w-5" /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#718078]">Pharmacy mode</p><p className="mt-0.5 text-xs font-extrabold text-[#142b45]">Demonstration</p></div></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <Reveal><div className="grid overflow-hidden rounded-2xl border border-[#e2ebe5] bg-white md:grid-cols-3">
          {[{label:"Registered pharmacist",value:"Not verified",Icon:Stethoscope},{label:"Drug licence",value:"Not published",Icon:ShieldCheck},{label:"Stock refresh",value:"Demonstration",Icon:Clock3}].map(({label,value,Icon},index)=>(
            <div key={label} className={`flex items-center gap-3 p-5 ${index>0?"border-t border-[#e2ebe5] md:border-l md:border-t-0":""}`}><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf7f1] text-[#087f5b]"><Icon className="h-5 w-5" /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#718078]">{label}</p><p className="mt-1 text-sm font-extrabold text-[#142b45]">{value}</p></div></div>
          ))}
        </div></Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 lg:px-10">
        <Reveal className="mb-7 flex items-end justify-between gap-4"><div><p className="text-sm font-extrabold text-[#087f5b]">Medicine discovery</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#142b45] sm:text-[42px]">Frequently needed medicines</h2></div><Link href="/medicines" className="hidden min-h-11 items-center gap-2 text-sm font-bold text-[#087f5b] sm:inline-flex">View directory<ArrowRight className="h-4 w-4" /></Link></Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{featured.map((medicine,index)=><Reveal key={`${medicine.name}-${index}`} delay={index*0.06}><article className="group h-full rounded-[20px] border border-[#e2ebe5] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#bfdaca] hover:shadow-[0_18px_45px_rgba(20,43,69,.08)]"><div className="flex items-start justify-between gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2f7f4] text-[#087f5b] transition group-hover:bg-[#eaf7f1]"><Cross className="h-6 w-6" /></span><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${medicine.status==="Available"?"bg-[#eaf7f1] text-[#087f5b]":"bg-[#f1f4f2] text-[#718078]"}`}>{medicine.status}</span></div><h3 className="mt-5 text-lg font-extrabold leading-snug text-[#142b45]">{medicine.name}</h3><p className="mt-2 text-sm text-[#718078]">{medicine.category}</p><Link href={medicine.slug?`/medicines/${medicine.slug}`:"/medicines"} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#087f5b]">View details<ArrowRight className="h-4 w-4" /></Link></article></Reveal>)}</div>
      </section>

      <section className="overflow-hidden border-y border-[#e2ebe5] bg-[#edf6f1]"><div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[.92fr_1.08fr] lg:px-10">
        <Reveal><div className="relative overflow-hidden rounded-[28px]"><Image src="/assets/medicine-bottle.jpg" alt="Illustrative medicine packaging on a pharmacy shelf" width={1200} height={840} sizes="(max-width: 1024px) 100vw, 48vw" className="h-[390px] w-full object-cover sm:h-[480px]" /><div className="absolute inset-0 bg-gradient-to-t from-[#103b32]/35 to-transparent" /><p className="absolute bottom-5 left-5 rounded-full border border-white/40 bg-[#103b32]/80 px-3 py-2 text-xs font-bold text-white backdrop-blur-md">Illustrative healthcare image</p></div></Reveal>
        <Reveal delay={0.08}><p className="text-sm font-extrabold text-[#087f5b]">A simple pharmacy experience</p><h2 className="mt-3 max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-[#142b45]">Search clearly. Confirm directly. Visit with confidence.</h2><p className="mt-5 max-w-xl leading-7 text-[#64756d]">Aarogya Medical is designed to make essential pharmacy information easy to find. Availability can change throughout the day, so call before making a visit.</p><div className="mt-7 grid gap-3 sm:grid-cols-2">{[["01","Search","Find a medicine by name"],["02","Review","Check the freshness label"],["03","Confirm","Call the pharmacy"],["04","Visit","Use the configured directions"]].map(([number,title,body])=><div key={number} className="rounded-2xl border border-white/80 bg-white/75 p-4"><div className="flex items-start gap-3"><span className="text-xs font-extrabold text-[#087f5b]">{number}</span><div><h3 className="font-extrabold text-[#142b45]">{title}</h3><p className="mt-1 text-sm text-[#718078]">{body}</p></div></div></div>)}</div></Reveal>
      </div></section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10"><div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]"><Reveal><p className="text-sm font-extrabold text-[#087f5b]">Pharmacist information</p><h2 className="mt-2 text-3xl font-extrabold text-[#142b45]">Professional care, clearly identified.</h2></Reveal><Reveal delay={0.08}><div className="grid items-center gap-6 rounded-[28px] border border-[#e2ebe5] bg-white p-5 sm:grid-cols-[220px_1fr] sm:p-7"><div className="relative h-[220px] overflow-hidden rounded-[20px] bg-[#eaf7f1]"><Image src="/assets/sample-pharmacist.jpg" alt="Sample portrait clearly marked as demonstration only" fill sizes="220px" className="object-cover" /><span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-[#718078]">Sample image</span></div><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#718078]">Professional profile</p><h3 className="mt-2 text-3xl font-extrabold text-[#142b45]">Example Pharmacist</h3><p className="mt-4 leading-7 text-[#64756d]">This is a demonstration profile only. Real name, photograph, qualification and registration information must be verified before publication.</p><Link href="/pharmacist" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#087f5b]">View pharmacist page<ArrowRight className="h-4 w-4" /></Link></div></div></Reveal></div></section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10"><div className="grid gap-5 lg:grid-cols-[1fr_.72fr]">
        <Reveal className="relative overflow-hidden rounded-[28px] bg-[#142b45] p-7 text-white sm:p-10"><div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#087f5b]/30 blur-3xl" /><div className="relative"><p className="text-sm font-extrabold text-[#8fd1b4]">Aarogya Medical</p><h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Find us in Kanpur.</h2><p className="mt-4 max-w-md leading-7 text-[#cbd7df]">{demoPharmacy.address}</p><div className="mt-6 flex flex-wrap gap-3">{phoneHref&&<a href={phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-[#142b45]"><Phone className="h-4 w-4" />Call</a>}<Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-bold text-white"><MapPin className="h-4 w-4" />Contact details</Link></div></div></Reveal>
        <Reveal delay={0.08} className="rounded-[28px] border border-[#e2ebe5] bg-white p-7 sm:p-8"><h2 className="text-2xl font-extrabold text-[#142b45]">Frequently asked</h2><div className="mt-5 divide-y divide-[#e2ebe5]">{[["How can I check medicine availability?","Search the medicine directory, then confirm the current status directly with the pharmacy."],["What does “Not confirmed” mean?","The stock status has not been refreshed recently or has not been published by the pharmacy."],["How often is stock updated?","Update frequency is controlled by the pharmacy. The last confirmation is shown wherever available."],["How do I find the pharmacy?","Use the contact page for the configured address and directions. A verified address is not yet published in demo mode."]].map(([question,answer])=><details key={question} className="group py-4"><summary className="cursor-pointer list-none pr-8 text-sm font-extrabold text-[#142b45]">{question}<span className="float-right text-[#087f5b]">+</span></summary><p className="mt-3 pr-5 text-sm leading-6 text-[#64756d]">{answer}</p></details>)}</div></Reveal>
      </div></section>
    </main>
  );
}
