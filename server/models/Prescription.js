import mongoose from "mongoose";

const prescriptionSchema = new mongoose.Schema({
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient" },
  diagnosis: String,
  medicines: [
    {
      name: String,
      dosage: String,
      duration: String,
    },
  ],
  date: { type: Date, default: Date.now },
});

export default mongoose.model("Prescription", prescriptionSchema);
