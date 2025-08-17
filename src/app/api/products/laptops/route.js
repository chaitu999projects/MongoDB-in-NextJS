import LaptopModel from "@/app/utils/models/Laptop";
import { NextResponse } from "next/server";

export async function GET() {
    const LPdata = await LaptopModel.find({})
  return NextResponse.json({LPdata});
}

export async function POST(req) {
  const { title, brand, model, proccesor, price } = await req.json();
  await LaptopModel.create({
    title,
    brand,
    model,
    proccesor,
    price,
  });

  return NextResponse.json({success:"Laptop Added Successfully!"});
}
