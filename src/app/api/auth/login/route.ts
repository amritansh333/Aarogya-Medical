import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { authenticate } from "@/lib/auth";

const attempts = new Map<string, { count: number; resetAt: number }>();
const schema = z.object({ email: z.string().email().max(254), password: z.string().min(8).max(128) });

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";
  const now = Date.now();
  const state = attempts.get(ip);
  if (state && state.resetAt > now && state.count >= 5) return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });
  if (!state || state.resetAt <= now) attempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
  else state.count++;
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid login details" }, { status: 400 });
  const session = await authenticate(parsed.data.email, parsed.data.password);
  if (!session) return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  return NextResponse.json({ ok: true });
}
