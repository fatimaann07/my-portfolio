import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Project from "@/model/project";

export async function GET() {
  try {
    await connectDB();

    const projects = await Project.find({}).sort({ createdAt: -1 }).lean();

    return NextResponse.json(
      {
        success: true,
        projects,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET Projects Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch projects.",
      },
      { status: 500 },
    );
  }
}
