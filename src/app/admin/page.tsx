import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { connection } from "next/server";
export default async function AdminPage(){await connection();const session=await getSession();redirect(session ? "/admin/dashboard" : "/admin/login")}
