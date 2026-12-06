import { connectDB } from "@/lib/db";
import { Food } from "@/models/Food";
import { NextRequest, NextResponse } from "next/server";

type Ctx = {params:Promise<{id:string}>}

//localhost:3000/api/products/1
export async function GET(req:NextRequest,{params}:Ctx) {
    
    return NextResponse.json({message:`get by id and id = ${(await params).id}`})
}

export async function DELETE(req:NextRequest,{params}:Ctx){

    await connectDB()
    await Food.findByIdAndDelete((await params).id)
    return NextResponse.json({message:"Food Deleted"},{status:200})
}
//DELETE
//PATCH
//PUT