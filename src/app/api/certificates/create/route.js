import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/mongodb";
import Certificate from "@/model/certificate";

export const runtime = "nodejs";

export async function POST(req) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "admin") {
      return NextResponse.json(
        { error: "Unauthorized access" },
        { status: 401 },
      );
    }

    const data = await req.json();

    const {
  title,
  issuer,
  issueDate,
  category,
  logoType,
  certificateUrl,
  publicId,
  resourceType,
  imageUrl,
  imagePublicId,
  verificationUrl,
  description,
} = data;

    if (
  !title?.trim() ||
  !issuer?.trim() ||
  !issueDate ||
  !certificateUrl ||
  !publicId ||
  !imageUrl
) {
      return NextResponse.json(
        { error: "Please provide all required fields" },
        { status: 400 },
      );
    }

    // Validate URLs
try {
  const certificate = new URL(certificateUrl);

  if (
    certificate.protocol !== "https:" ||
    certificate.hostname !== "res.cloudinary.com"
  ) {
    throw new Error("Invalid Cloudinary URL");
  }

  // Validate Image URL
  const image = new URL(imageUrl);

  if (
    image.protocol !== "https:" ||
    image.hostname !== "res.cloudinary.com"
  ) {
    throw new Error("Invalid Cloudinary image URL");
  }

  if (verificationUrl) {
    const verification = new URL(verificationUrl);

    if (!["http:", "https:"].includes(verification.protocol)) {
      throw new Error("Invalid verification URL");
    }
  }
} catch {
  return NextResponse.json(
    { error: "Invalid certificate or verification URL" },
    { status: 400 },
  );
}

    await connectDB();
    console.log("Certificate model:", Certificate.modelName);
    console.log("Schema fields:", Object.keys(Certificate.schema.paths));
    console.log("ID schema:", Certificate.schema.path("id"));

    // Save certificate
    const newCertificate = await Certificate.create({
  title,
  issuer,
  issueDate,
  category,
  logoType,

  // PDF Details
  certificateUrl,
  publicId,
  resourceType,

  // Image Details
  imageUrl,
  imagePublicId,

  description,
});

    return NextResponse.json(
      {
        success: true,
        message: "Certificate saved successfully",
        certificate: newCertificate,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Certificate creation error:", error);

    return NextResponse.json(
      { error: "Failed to save certificate" },
      { status: 500 },
    );
  }
}
