import {
  loadCommunityScholarships,
  createCommunityScholarship,
  toggleCommunityInterest,
} from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const scholarships = loadCommunityScholarships();
    return NextResponse.json({ scholarships });
  } catch (err) {
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const userId = request.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json(
        { error: "Not authenticated." },
        { status: 401 }
      );
    }

    const body = await request.json();

    // Toggle interest
    if (body.action === "interest") {
      const result = toggleCommunityInterest(body.scholarshipId, Number(userId));
      if (result.error) {
        return NextResponse.json({ error: result.error }, { status: 404 });
      }
      return NextResponse.json({ scholarship: result.scholarship });
    }

    // Create new community scholarship
    const {
      name,
      amount,
      description,
      eligibility,
      deadline,
      donorName,
      donorEmail,
      category,
      state,
      course,
    } = body;

    if (!name || !amount || !description || !deadline) {
      return NextResponse.json(
        { error: "Name, amount, description, and deadline are required." },
        { status: 400 }
      );
    }

    const result = createCommunityScholarship({
      name,
      amount,
      description,
      eligibility,
      deadline,
      donorName: donorName || "Anonymous",
      donorEmail: donorEmail || "",
      donorId: Number(userId),
      category,
      state,
      course,
    });

    return NextResponse.json({ scholarship: result.scholarship });
  } catch (err) {
    console.error("Community API error:", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
