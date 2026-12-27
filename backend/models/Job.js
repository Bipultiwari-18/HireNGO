
import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    organization: {
      name: {
        type: String,
        required: true,
      },
      description: String,
      website: String,
      location: String,
    },

    cause: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    jobType: {
      type: String,
      required: true,
      enum: [
        "Full-time",
        "Part-time",
        "Internship",
        "Volunteer",
        "Contract",
      ],
    },

    description: {
      type: String,
      required: true,
    },

    responsibilities: {
      type: [String],
      default: [],
    },

    requirements: {
      type: [String],
      default: [],
    },

    applicationDeadline: {
      type: Date,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Job = mongoose.model("Job", jobSchema);

export default Job;
