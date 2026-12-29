import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { connection } from "next/server";
export default async function ProtectedLayout({ children }: LayoutProps<"/admin">) {
  await connection();
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return <div className="min-h-screen bg-[#f4faf7]"><aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-slate-200 bg-white p-5 lg:block"><Link href="/" className="text-lg font-bold text-[#10233e]">Aarogya Admin</Link><nav className="mt-8 space-y-2">{[["Dashboard","/admin/dashboard"],["Medicines","/admin/medicines"],["Stock","/admin/stock"],["Pharmacy","/admin/pharmacy"],["Pharmacist","/admin/pharmacist"],["Documents","/admin/documents"],["Audit logs","/admin/audit-logs"]].map(([label,href])=><Link key={href} href={href} className="block rounded-xl px-3 py-3 text-sm font-bold text-slate-600 hover:bg-emerald-50 hover:text-emerald-800">{label}</Link>)}</nav></aside><main className="lg:ml-64"><div className="border-b border-slate-200 bg-white/95 px-5 py-4"><div className="flex items-center justify-between"><p className="text-sm font-bold text-[#10233e]">Administration</p><form action="/api/auth/logout" method="post"><button className="text-sm font-bold text-slate-500">Log out</button></form></div></div><div className="p-5 sm:p-8">{children}</div></main></div>;
}
