import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";

export const dynamic = 'force-dynamic';

export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const body = await req.json();
    
    const db = await connectToDatabase();
    const collection = db.collection("sellers");
    
    const seller = await collection.findOne({ slug });
    if (!seller) return NextResponse.json({ valid: false, error: "not found" }, { status: 404 });
    
    console.log("Seller passcode:", seller.passcode);
    console.log("Entered passcode:", body.passcode);
    
    // Allow editing if no passcode was set (backward compatibility)
    if (!seller.passcode || seller.passcode === body.passcode) {
      return NextResponse.json({ valid: true });
    } else {
      return NextResponse.json({ valid: false, error: "incorrect passcode" }, { status: 403 });
    }
  } catch (err) {
    console.error("Verify error:", err);
    return NextResponse.json({ valid: false, error: String(err) }, { status: 500 });
  }
}
