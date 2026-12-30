import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import mongoose from "mongoose";

import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/mongodb";
import Certificate from "@/model/certificate";
import cloudinary from "@/lib/cloudinary";

export const runtime = "nodejs";

export async function DELETE(req, { params }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "admin") {
      return NextResponse.json(
        { error: "Unauthorized access" },
        { status: 401 },
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid certificate ID" },
        { status: 400 },
      );
    }

    await connectDB();

    const certificate = await Certificate.findById(id);

    if (!certificate) {
      return NextResponse.json(
        { error: "Certificate not found" },
        { status: 404 },
      );
    }

    // Delete file from Cloudinary
    if (certificate.publicId) {
      const result = await cloudinary.uploader.destroy(certificate.publicId, {
        resource_type: certificate.resourceType || "image",
      });

      console.log("Cloudinary deletion:", result);
    }

    // Delete record from MongoDB
    await Certificate.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Certificate deleted successfully",
    });
  } catch (error) {
    console.error("Certificate deletion error:", error);

    return NextResponse.json(
      { error: "Failed to delete certificate" },
      { status: 500 },
    );
  }
}
