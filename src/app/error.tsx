"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto max-w-xl px-5 py-20 text-center">
      <h1 className="text-2xl font-bold text-[#10233e]">Something went wrong</h1>
      <p className="mt-3 text-sm text-slate-600">Please try again.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 min-h-11 rounded-xl bg-emerald-700 px-5 text-sm font-bold text-white"
      >
        Try again
      </button>
    </main>
  );
}
