import connectDB from "@/app/utils/config/db";
import MobileModel from "@/app/utils/models/Mobile";
import { NextResponse } from "next/server";


const DBcon = async() => {
  await connectDB()
}

DBcon()
export async function GET() {
  // const MBdata = await MobileModel.find({})
  console.log("guhghugyugygy");
  
  return NextResponse.json({mobile:"Hlo Mobiles"})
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
