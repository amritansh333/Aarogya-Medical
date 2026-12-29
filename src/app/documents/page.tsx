import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Public Documents",
  description: "Publicly approved and verified Aarogya Medical pharmacy documents.",
  alternates: { canonical: "/documents" },
};

export default function DocumentsPage() {
  return (
    <main>
      <section className="border-b border-[#e2ebe5] bg-[#f7faf8]"><div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 lg:px-10"><p className="text-sm font-extrabold text-[#087f5b]">Transparency</p><h1 className="mt-3 text-5xl font-extrabold tracking-tight text-[#142b45]">Public documents</h1><p className="mt-5 max-w-2xl leading-7 text-[#64756d]">Only explicitly approved, accurate and verified documents should appear here.</p></div></section>
      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 lg:px-10"><div className="flex gap-4 rounded-[24px] border border-[#eadfbd] bg-[#fffaf0] p-6"><ShieldAlert className="h-6 w-6 shrink-0 text-[#b45309]" /><div><h2 className="font-extrabold text-[#142b45]">No verified documents published</h2><p className="mt-2 text-sm leading-6 text-[#64756d]">No sample certificates or licences are presented as official. Verified documents will appear here only after pharmacy approval.</p></div></div></section>
    </main>
  );
}
