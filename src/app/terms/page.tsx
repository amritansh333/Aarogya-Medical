import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms of Use", description: "Terms for using the Aarogya Medical website.", alternates: { canonical: "/terms" } };
export default function TermsPage() {
  return <main className="border-b border-[#e2ebe5] bg-[#f7faf8]"><article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:px-10"><p className="text-sm font-extrabold text-[#087f5b]">Legal</p><h1 className="mt-3 text-5xl font-extrabold tracking-tight text-[#142b45]">Terms of Use</h1><div className="mt-8 space-y-5 leading-7 text-[#64756d]"><p>Medicine availability and pharmacy details shown in demonstration mode are not verified. Confirm stock and opening information directly with the pharmacy before visiting.</p><p>This website provides information only and does not offer dosage recommendations or medical advice. Consult a qualified healthcare professional for treatment decisions.</p></div></article></main>;
}
