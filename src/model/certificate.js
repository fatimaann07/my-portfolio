import mongoose from "mongoose";
import certificateSchema from "@/schema/certificateSchema";

const Certificate =
  mongoose.models.Certificate ||
  mongoose.model("Certificate", certificateSchema);

export default Certificate;