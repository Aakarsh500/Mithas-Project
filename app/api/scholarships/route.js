import { SCHOLARSHIPS } from "@/lib/scholarships";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ scholarships: SCHOLARSHIPS });
}
