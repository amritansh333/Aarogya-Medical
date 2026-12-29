import { NextResponse } from "next/server";
import { clearSession, getSession } from "@/lib/auth";
export async function POST() {
  if (await getSession()) await clearSession();
  return NextResponse.json({ ok: true });
}
