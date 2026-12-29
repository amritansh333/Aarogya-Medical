import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "Pharmacist",
  description: "Demonstration pharmacist profile for Aarogya Medical in Kanpur.",
  alternates: { canonical: "/pharmacist" },
};

export default function PharmacistPage() {
  return (
    <main>
      <section className="border-b border-[#e2ebe5] bg-[#f7faf8]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="grid items-center gap-8 md:grid-cols-[320px_1fr]">
            <div className="relative h-[360px] overflow-hidden rounded-[28px] border border-white bg-[#eaf7f1] shadow-[0_20px_60px_rgba(16,59,50,.10)]">
              <Image src="/assets/sample-pharmacist.jpg" alt="Sample portrait clearly marked as demonstration only" fill sizes="320px" className="object-cover" />
              <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-2 text-xs font-bold text-[#718078]">Sample image · not a real staff profile</span>
            </div>
            <div>
              <p className="text-sm font-extrabold text-[#087f5b]">Professional introduction</p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#142b45] sm:text-5xl">Example Pharmacist</h1>
              <p className="mt-5 max-w-xl leading-7 text-[#64756d]">This page is a demonstration profile only. The name, photograph, qualification and registration details have not been verified and must not be represented as authentic Aarogya Medical staff information.</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#e2ebe5] bg-white p-5"><GraduationCap className="h-5 w-5 text-[#087f5b]" /><p className="mt-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#718078]">Qualification</p><p className="mt-1 font-extrabold text-[#142b45]">Not verified</p></div>
                <div className="rounded-2xl border border-[#e2ebe5] bg-white p-5"><BadgeCheck className="h-5 w-5 text-[#087f5b]" /><p className="mt-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#718078]">Registration</p><p className="mt-1 font-extrabold text-[#142b45]">REG-DEMO-0001</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
