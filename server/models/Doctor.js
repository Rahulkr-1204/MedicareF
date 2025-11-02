const mongoose = require("mongoose");

const prescriptionSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  medicineName: { type: String, required: true },
  dosage: { type: String, required: true },
  instructions: { type: String },
  prescribedAt: { type: Date, default: Date.now },
});

const doctorSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    specialty: { type: String, required: true },
    experience: { type: Number, default: 0 }, // in years
    contact: { type: String },
    earnings: { type: Number, default: 0 },

    patients: [
      { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // linked patients
    ],

    prescriptions: [prescriptionSchema], // embedded prescription data
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);
