import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/mongodb";
import Project from "@/model/project";

const allowedCategories = [
  "Web Development",
  "AI & Data Science",
  "Games",
  "Others",
];

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);

    if (session?.user?.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Unauthorized." },
        { status: 403 },
      );
    }

    await connectDB();

    const body = await request.json();

    const {
      title,
      category,
      featured,
      image,
      publicId,
      resourceType,
      tags,
      githubUrl,
      liveUrl,
      description,
    } = body;

    if (!title?.trim() || !image || !publicId) {
      return NextResponse.json(
        {
          success: false,
          message: "Title and uploaded project image are required.",
        },
        { status: 400 },
      );
    }

    if (!allowedCategories.includes(category)) {
      return NextResponse.json(
        { success: false, message: "Invalid project category." },
        { status: 400 },
      );
    }

    if (!Array.isArray(tags) || !tags.every((tag) => typeof tag === "string")) {
      return NextResponse.json(
        { success: false, message: "Invalid project tags." },
        { status: 400 },
      );
    }

    const project = await Project.create({
      title: title.trim(),
      category,
      featured: Boolean(featured),
      image,
      publicId,
      resourceType: resourceType || "image",
      tags: tags.map((tag) => tag.trim()).filter(Boolean),
      githubUrl: githubUrl || "",
      liveUrl: liveUrl || "",
      description: description || "",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Project created successfully.",
        project,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Create Project Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create project.",
      },
      { status: 500 },
    );
  }
}
