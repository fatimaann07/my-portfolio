import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Certificate from "@/model/certificate";

export const runtime = "nodejs";

export async function GET() {
  try {
    await connectDB();

    const certificates = await Certificate.find({})
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(
      {
        success: true,
        certificates,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Fetch certificates error:", error);

    return NextResponse.json(
      { error: "Failed to fetch certificates" },
      { status: 500 },
    );
  }
}
