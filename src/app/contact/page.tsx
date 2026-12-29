import type { Metadata } from "next";
import { Clock3, MapPin, Phone } from "lucide-react";
import { demoPharmacy } from "@/content/demo-pharmacy";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Aarogya Medical and find its Kanpur pharmacy information.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <section className="border-b border-[#e2ebe5] bg-[#f7faf8]"><div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10"><p className="text-sm font-extrabold text-[#087f5b]">Get in touch</p><h1 className="mt-3 text-5xl font-extrabold tracking-tight text-[#142b45]">Contact the pharmacy.</h1><p className="mt-5 max-w-xl leading-7 text-[#64756d]">Use the direct options below for medicine questions and visiting information. All details remain clearly marked as demonstration data until verified.</p></div></section>
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[.75fr_1.25fr]">
          <div className="space-y-3">
            <ContactInfo icon={<Phone />} title="Telephone" body={demoPharmacy.phone} />
            <ContactInfo icon={<MapPin />} title="Location" body={demoPharmacy.address} />
            <ContactInfo icon={<Clock3 />} title="Hours" body={demoPharmacy.openingHours} />
          </div>
          <form action="/api/contact" method="post" className="rounded-[28px] border border-[#e2ebe5] bg-white p-6 shadow-[0_18px_50px_rgba(20,43,69,.06)] sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#142b45]">Send a message</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-bold text-[#142b45]">Name<input name="name" required minLength={2} maxLength={80} className="mt-2 min-h-12 w-full rounded-xl border border-[#dfe8e3] px-4 outline-none focus:border-[#087f5b] focus:ring-4 focus:ring-[#eaf7f1]" /></label>
              <label className="text-sm font-bold text-[#142b45]">Phone<input name="phone" required pattern="[0-9+ ()-]{7,20}" className="mt-2 min-h-12 w-full rounded-xl border border-[#dfe8e3] px-4 outline-none focus:border-[#087f5b] focus:ring-4 focus:ring-[#eaf7f1]" /></label>
            </div>
            <label className="mt-4 block text-sm font-bold text-[#142b45]">Message<textarea name="message" required minLength={10} maxLength={1000} rows={5} className="mt-2 w-full rounded-xl border border-[#dfe8e3] p-4 outline-none focus:border-[#087f5b] focus:ring-4 focus:ring-[#eaf7f1]" /></label>
            <button className="mt-5 min-h-12 w-full rounded-xl bg-[#087f5b] px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#065f46]">Send message</button>
            <p className="mt-3 text-xs leading-5 text-[#718078]">Do not submit sensitive health information through this form.</p>
          </form>
        </div>
      </section>
    </main>
  );
}

function ContactInfo({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return <div className="rounded-[20px] border border-[#e2ebe5] bg-white p-5"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf7f1] text-[#087f5b] [&>svg]:h-5 [&>svg]:w-5">{icon}</span><p className="mt-4 text-[10px] font-bold uppercase tracking-[0.12em] text-[#718078]">{title}</p><p className="mt-2 font-extrabold leading-6 text-[#142b45]">{body}</p></div>;
}
