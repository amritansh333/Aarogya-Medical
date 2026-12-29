export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10" aria-busy="true">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-200" />
      <div className="mt-5 h-56 animate-pulse rounded-3xl bg-slate-100" />
    </main>
  );
}
