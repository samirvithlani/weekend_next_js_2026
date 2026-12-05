import { NextRequest, NextResponse } from "next/server"



export async function GET(req:NextRequest) {
    
    
    

    return NextResponse.json({data:"food api called."})
}
export async function POST(req:NextRequest) {
    
    const body = await req.json()
    console.log("body",body)

    return NextResponse.json({data:body})
}