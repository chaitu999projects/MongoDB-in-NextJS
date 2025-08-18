import connectDB from "@/app/utils/config/db";
import LaptopModel from "@/app/utils/models/Laptop";
import { NextResponse } from "next/server";

const DBcon = async() => {
  await connectDB()
}

DBcon()

export async function GET() {
    // const LPdata = await LaptopModel.find({})
  return NextResponse.json({lzp:"bjhxbsahbhs"});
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
