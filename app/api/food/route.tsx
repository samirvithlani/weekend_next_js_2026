import { connectDB } from "@/lib/db";
import { Food } from "@/models/Food";
import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    await connectDB();
  const foods = await Food.find({});
  return NextResponse.json({ data: foods });
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const food = await Food.create({
      name: body.name,
      price: body.price,
      stock: body.stock,
    });
    return NextResponse.json({
      success: true,
      data: food,
    });
  } catch (err) {
    console.log("error...", err);
  }
}
