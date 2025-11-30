import clientPromise from "@/lib/dbConnect";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("carDoctor");
    const servicesCollection = db.collection("services");

    const services = await servicesCollection.find().toArray();

    return NextResponse.json(services);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
