const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },

    registration: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Registration",
      required: true,
    },

    certificateType: {
      type: String,
      enum: ["participation", "winner", "runner-up", "organizer"],
      default: "participation",
    },

    position: {
      type: String,
      default: "",  // 1st, 2nd, 3rd etc
    },

    verificationId: {
      type: String,
      unique: true,
      required: true,
    },

    certificateUrl: {
      type: String,
      default: "",  // Cloudinary PDF URL
    },

    issuedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Certificate = mongoose.model("Certificate", certificateSchema);

module.exports = Certificate;