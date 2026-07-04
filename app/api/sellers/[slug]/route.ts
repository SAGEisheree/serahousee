import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";

export const dynamic = 'force-dynamic';

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const db = await connectToDatabase();
    const collection = db.collection("sellers");
    const seller = await collection.findOne({ slug });
    if (!seller) return NextResponse.json({ error: "not found" }, { status: 404 });
    return NextResponse.json(seller);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const body = await req.json();
    
    const db = await connectToDatabase();
    const collection = db.collection("sellers");
    
    // Verify passcode
    const seller = await collection.findOne({ slug });
    if (!seller) return NextResponse.json({ error: "not found" }, { status: 404 });
    
    // Allow editing if no passcode was set (backward compatibility)
    if (seller.passcode && seller.passcode !== body.passcode) {
      return NextResponse.json({ error: "incorrect passcode" }, { status: 403 });
    }
    
    const updateDoc = {
      name: body.name || seller.name,
      description: body.description !== undefined ? body.description : seller.description,
      stock: Number(body.stock) ?? seller.stock,
      capacity: Number(body.capacity) ?? seller.capacity,
      images: Array.isArray(body.images) ? body.images : (body.images || "").split(",").map((s: string) => s.trim()).filter(Boolean),
      contactName: body.contactName !== undefined ? body.contactName : seller.contactName,
      contactEmail: body.contactEmail !== undefined ? body.contactEmail : seller.contactEmail,
      contactPhone: body.contactPhone !== undefined ? body.contactPhone : seller.contactPhone,
      updatedAt: new Date(),
    };
    
    await collection.updateOne({ slug }, { $set: updateDoc });
    
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const body = await req.json();
    
    const db = await connectToDatabase();
    const collection = db.collection("sellers");
    
    // Verify passcode
    const seller = await collection.findOne({ slug });
    if (!seller) return NextResponse.json({ error: "not found" }, { status: 404 });
    
    // Allow deletion if no passcode was set (backward compatibility)
    if (seller.passcode && seller.passcode !== body.passcode) {
      return NextResponse.json({ error: "incorrect passcode" }, { status: 403 });
    }
    
    await collection.deleteOne({ slug });
    
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
