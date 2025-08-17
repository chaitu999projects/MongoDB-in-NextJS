import MobileModel from "@/app/utils/models/Mobile";
import { NextResponse } from "next/server";

export async function GET() {
  const MBdata = await MobileModel.find({})
  return NextResponse.json(MBdata)
}

export async function POST(request) {
  const {title, model, price} = await request.json();
  await MobileModel.create({
    title,
    model,
    price
  });

  return NextResponse.json({success:"Added Successfully!"})
}
