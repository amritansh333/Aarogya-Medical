import { HeartPulse, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { demoPharmacy } from "@/content/demo-pharmacy";

export function PublicFooter() {
  return (
    <footer className="border-t border-[#e2ebe5] bg-[#103b32] text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_.7fr_.9fr]">
          <div>
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-white text-[#087f5b]">
              <HeartPulse className="h-5 w-5" />
            </span>
            <span><span className="block font-extrabold">Aarogya Medical</span><span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-[#bfe8d7]">Kanpur, Uttar Pradesh</span></span>
          </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#d7e7df]">A locally focused way to search medicine information and confirm availability directly with the pharmacy.</p>
          </div>
          <nav className="grid content-start gap-3 text-sm" aria-label="Footer navigation">
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-[#9fcbb7]">Explore</p>
            <Link href="/medicines" className="hover:text-[#bfe8d7]">Medicines</Link>
            <Link href="/pharmacy" className="hover:text-[#bfe8d7]">Pharmacy</Link>
            <Link href="/pharmacist" className="hover:text-[#bfe8d7]">Pharmacist</Link>
            <Link href="/documents" className="hover:text-[#bfe8d7]">Documents</Link>
          </nav>
          <div className="grid content-start gap-3 text-sm">
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-[#9fcbb7]">Contact</p>
            {demoPharmacy.phone && <p className="flex items-center gap-2"><Phone className="h-4 w-4" />{demoPharmacy.phone}</p>}
            <p className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" /><span>{demoPharmacy.address}</span></p>
            <Link href="/privacy-policy" className="hover:text-[#bfe8d7]">Privacy policy</Link>
            <Link href="/terms" className="hover:text-[#bfe8d7]">Terms of use</Link>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-5 text-xs leading-5 text-[#b7cec2]">
          Demonstration website. Pharmacy, licence, staff and contact details are not verified. Stock information is sample data until connected to confirmed pharmacy records.
        </p>
      </div>
    </footer>
  );
}
