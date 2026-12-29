 "use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { HeartPulse, Menu, Phone, X } from "lucide-react";
import { demoPharmacy } from "@/content/demo-pharmacy";
import Link from "next/link";
import { useState } from "react";

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const links = [
    ["Home", "/"],
    ["Medicines", "/medicines"],
    ["Pharmacy", "/pharmacy"],
    ["Pharmacist", "/pharmacist"],
    ["Contact", "/contact"],
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" className="flex min-h-11 items-center gap-2.5" aria-label="Aarogya Medical Store home">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#087f5b] text-white shadow-[0_8px_22px_rgba(8,127,91,.18)]">
            <HeartPulse className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#bfe8d7]" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-extrabold tracking-tight text-[#10233e]">Aarogya</span>
            <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-[#718078]">Medical Store</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary navigation">
          {links.map(([label, href]) => {
            return <Link key={href} href={href} className="nav-link">{label}</Link>;
          })}
        </nav>
        <div className="flex items-center gap-2">
          {demoPharmacy.phone && (
            <a href={`tel:${demoPharmacy.phone.replace(/\s/g, "")}`} className="hidden min-h-11 items-center gap-2 rounded-xl bg-[#087f5b] px-4 text-sm font-bold text-white shadow-[0_8px_20px_rgba(8,127,91,.16)] transition hover:-translate-y-0.5 hover:bg-[#065f46] sm:inline-flex">
              <Phone className="h-4 w-4" /><span>Call now</span>
            </a>
          )}
          <button type="button" className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#dfe8e3] text-[#142b45] lg:hidden" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-navigation" aria-label="Mobile navigation" initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden border-t border-slate-100 bg-white lg:hidden">
            <div className="mx-auto grid max-w-7xl gap-1 px-5 py-4 sm:px-8">
              {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="flex min-h-12 items-center rounded-xl px-3 text-sm font-bold text-[#142b45] hover:bg-[#eaf7f1] hover:text-[#087f5b]">{label}</Link>)}
              {demoPharmacy.phone && <a href={`tel:${demoPharmacy.phone.replace(/\s/g, "")}`} className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#087f5b] text-sm font-bold text-white"><Phone className="h-4 w-4" />Call pharmacy</a>}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
