import type { Metadata } from "next";
import { Clock3, MapPin, Phone, ShieldCheck } from "lucide-react";
import { demoPharmacy } from "@/content/demo-pharmacy";

export const metadata: Metadata = {
  title: "Pharmacy in Kanpur",
  description: "Public information and contact details for Aarogya Medical in Kanpur, Uttar Pradesh.",
  alternates: { canonical: "/pharmacy" },
};

export default function PharmacyPage() {
  return (
    <main>
      <section className="border-b border-[#e2ebe5] bg-[#f7faf8]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <p className="text-sm font-extrabold text-[#087f5b]">About the pharmacy</p>
          <h1 className="mt-3 max-w-3xl text-5xl font-extrabold leading-tight tracking-tight text-[#142b45]">A clear, useful local pharmacy profile.</h1>
          <p className="mt-5 max-w-2xl leading-7 text-[#64756d]">Aarogya Medical is presented here as a demonstration pharmacy. Real registration, address and operating details must be verified before publication.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="grid gap-5 md:grid-cols-2">
          <Info icon={<MapPin />} title="Location" body={demoPharmacy.address} />
          <Info icon={<Phone />} title="Telephone" body={demoPharmacy.phone} />
          <Info icon={<Clock3 />} title="Hours" body={demoPharmacy.openingHours} />
          <Info icon={<ShieldCheck />} title="Drug licence" body="Not verified / not published" />
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
          <div className="rounded-[28px] bg-[#103b32] p-7 text-white sm:p-9">
            <p className="text-sm font-bold text-[#9fcbb7]">Our approach</p>
            <h2 className="mt-3 text-3xl font-extrabold">Practical information, direct confirmation.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-[#d7e7df]">The website is intended to help customers find medicine information and confirm availability before visiting. It does not replace professional pharmaceutical advice.</p>
          </div>
          <div className="rounded-[28px] border border-[#e2ebe5] bg-white p-7">
            <h2 className="text-xl font-extrabold text-[#142b45]">Demonstration facilities</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#64756d]">{["Medicine search","Prescription dispensing enquiry","OTC medicine information","Direct pharmacy confirmation"].map((item)=><li key={item} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#087f5b]" />{item}</li>)}</ul>
          </div>
        </div>
      </section>
    </main>
  );
}

function Info({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return <div className="rounded-[20px] border border-[#e2ebe5] bg-white p-5"><div className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf7f1] text-[#087f5b] [&>svg]:h-5 [&>svg]:w-5">{icon}</span><div><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#718078]">{title}</p><p className="mt-2 font-extrabold text-[#142b45]">{body}</p></div></div></div>;
}
