import { HeartPulse, Phone } from "lucide-react";
import { demoPharmacy } from "@/content/demo-pharmacy";
import Link from "next/link";

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" className="flex min-h-11 items-center gap-2" aria-label="Medical store home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-white">
            <HeartPulse className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold text-[#10233e]">Aarogya</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Medical Store
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          <Link href="/" className="nav-link">Home</Link>
          <Link href="/medicines" className="nav-link">Medicines</Link>
          <Link href="/pharmacy" className="nav-link">Pharmacy</Link>
          <Link href="/pharmacist" className="nav-link">Pharmacist</Link>
        </nav>
        <a
          href={`tel:${demoPharmacy.phone.replace(/\s/g, "")}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-700 px-3 text-sm font-bold text-white hover:bg-emerald-800 sm:px-4"
        >
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">Call now</span>
        </a>
      </div>
    </header>
  );
}
