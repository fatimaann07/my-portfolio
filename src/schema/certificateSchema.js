import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    issuer: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      default: "Others",
      trim: true,
    },

    logoType: {
      type: String,
      default: "default",
    },

    description: {
      type: String,
      default: "",
    },

    certificateUrl: {
      type: String,
      required: true,
    },

    publicId: {
      type: String,
      required: true,
    },

    imageUrl: {
  type: String,
  required: true,
},

imagePublicId: {
  type: String,
},

    resourceType: {
      type: String,
      default: "image",
    },

    issueDate: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export default certificateSchema;
