const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  date: { type: String, required: true },
  time: { type: String },
  fee: { type: Number },
  status: { type: String, enum: ["Pending", "Confirmed"], default: "Pending" },
});

module.exports = mongoose.model("Appointment", appointmentSchema);
