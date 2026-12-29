import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Medicine } from "@/models/Medicine";
import { AuditLog } from "@/models/AuditLog";

const schema=z.object({name:z.string().trim().min(2).max(120),brand:z.string().trim().min(1).max(120),genericName:z.string().trim().min(2).max(120),manufacturer:z.string().trim().min(1).max(120),strength:z.string().trim().max(40).optional(),dosageForm:z.string().trim().min(1).max(40),category:z.string().trim().min(1).max(60)});
function slugify(v:string){return v.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")}
export async function POST(request:NextRequest){
 const session=await getSession(); if(!session)return NextResponse.json({error:"Unauthorized"},{status:401});
 const form=await request.formData();const parsed=schema.safeParse(Object.fromEntries(form));
 if(!parsed.success)return NextResponse.redirect(new URL("/admin/medicines/new?error=invalid",request.url));
 await connectToDatabase();const base=slugify(`${parsed.data.brand}-${parsed.data.name}-${parsed.data.strength||""}`);
 const existing=await Medicine.findOne({slug:base}).lean();if(existing)return NextResponse.redirect(new URL("/admin/medicines/new?error=duplicate",request.url));
 const medicine=await Medicine.create({...parsed.data,slug:base,isDemo:process.env.PHARMACY_DATA_MODE!=="real"});
 await AuditLog.create({admin:session.id,adminEmail:session.email,action:"medicine_created",entityType:"Medicine",entityId:String(medicine._id)});
 return NextResponse.redirect(new URL("/admin/medicines",request.url));
}
