import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AuditLog } from "@/models/AuditLog";
import { connectToDatabase } from "@/lib/mongodb";
const schema = z.object({ name: z.string().trim().min(2).max(80), phone: z.string().trim().regex(/^[0-9+ ()-]{7,20}$/), message: z.string().trim().min(10).max(1000) });
export async function POST(request: NextRequest) {
  const form = await request.formData();
  const parsed = schema.safeParse({ name: form.get("name"), phone: form.get("phone"), message: form.get("message") });
  if (!parsed.success) return NextResponse.redirect(new URL("/contact?error=invalid", request.url));
  await connectToDatabase();
  await AuditLog.create({ action: "public_contact_submission", entityType: "Contact", metadata: { name: parsed.data.name, phone: parsed.data.phone, message: parsed.data.message }, ipAddress: request.headers.get("x-forwarded-for")?.split(",")[0] });
  return NextResponse.redirect(new URL("/contact?sent=1", request.url));
}
