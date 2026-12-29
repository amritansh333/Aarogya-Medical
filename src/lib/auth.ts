import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/mongodb";
import { Admin } from "@/models/Admin";

const cookieName = "pharmacy_admin_session";

function secret() {
  const value = process.env.AUTH_SECRET;
  if (!value) throw new Error("AUTH_SECRET is not configured");
  return new TextEncoder().encode(value);
}

export async function authenticate(email: string, password: string) {
  await connectToDatabase();
  const admin = await Admin.findOne({ email: email.toLowerCase().trim(), active: true }).select("+passwordHash").lean();
  if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) return null;
  const hours = Number(process.env.ADMIN_SESSION_HOURS || 12);
  const token = await new SignJWT({ sub: String(admin._id), email: admin.email, role: admin.role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${hours}h`)
    .sign(secret());
  const jar = await cookies();
  jar.set(cookieName, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: hours * 3600 });
  await Admin.updateOne({ _id: admin._id }, { lastLoginAt: new Date() });
  return { id: String(admin._id), email: admin.email, role: admin.role };
}

export async function getSession() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    await connectToDatabase();
    const admin = await Admin.findOne({ _id: payload.sub, active: true }).lean();
    if (!admin) return null;
    return { id: String(admin._id), email: admin.email, role: admin.role };
  } catch {
    return null;
  }
}

export async function clearSession() {
  const jar = await cookies();
  jar.delete(cookieName);
}
