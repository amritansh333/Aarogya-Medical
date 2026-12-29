import { HeartPulse } from "lucide-react";
import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-white">
              <HeartPulse className="h-4 w-4" />
            </span>
            <span className="text-sm font-bold text-[#10233e]">Aarogya Medical Store</span>
          </Link>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-slate-500" aria-label="Footer navigation">
            <Link href="/medicines" className="hover:text-emerald-700">Medicines</Link>
            <Link href="/pharmacy" className="hover:text-emerald-700">Pharmacy</Link>
            <Link href="/contact" className="hover:text-emerald-700">Contact</Link>
            <Link href="/privacy-policy" className="hover:text-emerald-700">Privacy</Link>
            <Link href="/terms" className="hover:text-emerald-700">Terms</Link>
          </nav>
        </div>
        <p className="mt-6 border-t border-slate-100 pt-5 text-xs leading-5 text-slate-400">
          Demonstration website. Pharmacy and licence details are not verified. Availability is not confirmed until connected to a live database.
        </p>
      </div>
    </footer>
  );
}
