import mongoose from "mongoose";

const loginHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    loginTime: {
      type: Date,
      default: Date.now,
    },

    logoutTime: Date,

    ipAddress: String,

    browser: String,

    operatingSystem: String,

    device: String,

    status: {
      type: String,
      enum: ["SUCCESS", "FAILED"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "LoginHistory",
  loginHistorySchema
);