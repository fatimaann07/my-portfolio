import mongoose from "mongoose";
import projectSchema from "@/schema/projectSchema";
const Project =
  mongoose.models.Project || mongoose.model("Project", projectSchema);

export default Project;
