import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Stock } from "@/models/Stock";
import { StockHistory } from "@/models/StockHistory";
import { AuditLog } from "@/models/AuditLog";
const schema=z.object({medicineId:z.string().regex(/^[a-f\d]{24}$/i),status:z.enum(["available","out_of_stock","not_confirmed"])});
export async function POST(request:NextRequest){
 const session=await getSession();if(!session)return NextResponse.json({error:"Unauthorized"},{status:401});
 const parsed=schema.safeParse(Object.fromEntries(await request.formData()));if(!parsed.success)return NextResponse.redirect(new URL("/admin/stock?error=invalid",request.url));
 await connectToDatabase();await Stock.findOneAndUpdate({medicine:parsed.data.medicineId},{medicine:parsed.data.medicineId,status:parsed.data.status,lastConfirmedAt:parsed.data.status==="not_confirmed"?undefined:new Date(),confirmedBy:session.id},{upsert:true,setDefaultsOnInsert:true});
 await StockHistory.create({medicine:parsed.data.medicineId,status:parsed.data.status,confirmationType:"stock_update",confirmedBy:session.id,confirmedByName:session.email,isDemo:process.env.PHARMACY_DATA_MODE!=="real"});
 await AuditLog.create({admin:session.id,adminEmail:session.email,action:"stock_updated",entityType:"Stock",entityId:parsed.data.medicineId,metadata:{status:parsed.data.status}});
 return NextResponse.redirect(new URL("/admin/stock",request.url));
}
