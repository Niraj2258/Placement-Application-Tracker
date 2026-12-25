const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },

    role: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
    },

    applicationDate: {
      type: Date,
      required: [true, "Application date is required"],
      default: Date.now,
    },

    status: {
      type: String,
      enum: ["Applied", "Assessment", "Interview", "Selected", "Rejected"],
      default: "Applied",
    },

    notes: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Application", applicationSchema);