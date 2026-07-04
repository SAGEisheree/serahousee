import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const db = await connectToDatabase();
    const collection = db.collection("sellers");
    const results = await collection.find({}).limit(100).toArray();
    return NextResponse.json(results);
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = (body.name || "").trim();
    if (!name) return NextResponse.json({ error: "name required" }, { status: 400 });

    const slug = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9\-]/g, "");

    const doc = {
      name,
      slug,
      description: body.description || "",
      stock: Number(body.stock) || 0,
      capacity: Number(body.capacity) || 0,
      images: Array.isArray(body.images) ? body.images : (body.images || "").split(",").map((s: string) => s.trim()).filter(Boolean),
      passcode: body.passcode || "",
      contactName: body.contactName || "",
      contactEmail: body.contactEmail || "",
      contactPhone: body.contactPhone || "",
      createdAt: new Date(),
    };

    const db = await connectToDatabase();
    const collection = db.collection("sellers");
    await collection.updateOne({ slug }, { $set: doc }, { upsert: true });

    return NextResponse.json({ ok: true, slug }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
