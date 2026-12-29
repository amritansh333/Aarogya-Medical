import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-5 py-20 text-center">
      <p className="text-sm font-bold text-emerald-700">404</p>
      <h1 className="mt-2 text-3xl font-bold text-[#10233e]">Page not found</h1>
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-emerald-700 px-5 text-sm font-bold text-white">
        Return home
      </Link>
    </main>
  );
}
