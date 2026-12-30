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
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },
    issueDate: {
      type: Date,
    },

    public_id: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

export default certificateSchema;
