import { getAllUsers } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const users = getAllUsers();
    return NextResponse.json({ users });
  } catch (err) {
    return NextResponse.json(
      { error: "Server error." },
      { status: 500 }
    );
  }
}
