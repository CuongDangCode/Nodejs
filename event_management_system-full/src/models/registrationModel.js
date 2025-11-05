const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: true,
      ref: "User",
    },
    eventId: {
      type: String,
      required: true,
      ref: "Event",
    },
    registrationDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

registrationSchema.index({ studentId: 1, eventId: 1 }, { unique: true });

registrationSchema.index({ registrationDate: 1 });

const Registration = mongoose.model("Registration", registrationSchema);

module.exports = Registration;
