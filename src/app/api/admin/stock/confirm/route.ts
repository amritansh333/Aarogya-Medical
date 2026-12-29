import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { Stock } from "@/models/Stock";
import { StockHistory } from "@/models/StockHistory";
import { AuditLog } from "@/models/AuditLog";
export async function POST(request:NextRequest){
 const session=await getSession();if(!session)return NextResponse.json({error:"Unauthorized"},{status:401});
 await connectToDatabase();
 const stocks=await Stock.find({status:{$ne:"not_confirmed"}});
 await Stock.updateMany({},{lastConfirmedAt:new Date(),confirmedBy:session.id});
 await StockHistory.create({status:"available",confirmationType:"no_changes",confirmedBy:session.id,confirmedByName:session.email,isDemo:process.env.PHARMACY_DATA_MODE!=="real"});
 await AuditLog.create({admin:session.id,adminEmail:session.email,action:"weekly_stock_confirmed",entityType:"Stock",metadata:{confirmationType:"no_changes",stockCount:stocks.length}});
 return NextResponse.redirect(new URL("/admin/dashboard",request.url));
}
