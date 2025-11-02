const Patient = require("../models/Patient");
const Prescription = require("../models/Prescription");

// ====================== GET ALL PATIENTS (for logged-in doctor) ======================
exports.getDoctorPatients = async (req, res) => {
  try {
    // Ensure only doctors can access
    if (req.user.role !== "doctor") {
      return res.status(403).json({ success: false, message: "Access denied. Doctors only." });
    }

    const doctorId = req.user.id;
    const patients = await Patient.find({ doctor: doctorId }).populate("doctor", "name email");

    res.status(200).json({
      success: true,
      message: "Patients retrieved successfully",
      count: patients.length,
      patients,
    });
  } catch (error) {
    console.error("Error fetching patients:", error);
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

// ====================== ADD A NEW PATIENT (by doctor) ======================
exports.addPatient = async (req, res) => {
  try {
    if (req.user.role !== "doctor") {
      return res.status(403).json({ success: false, message: "Access denied. Doctors only." });
    }

    const doctorId = req.user.id;
    const { name, age, gender, contact, medicalHistory } = req.body;

    if (!name || !age || !gender || !contact) {
      return res.status(400).json({ success: false, message: "All required fields must be filled" });
    }

    const newPatient = await Patient.create({
      name,
      age,
      gender,
      contact,
      medicalHistory,
      doctor: doctorId,
    });

    res.status(201).json({
      success: true,
      message: "Patient added successfully",
      patient: newPatient,
    });
  } catch (error) {
    console.error("Error adding patient:", error);
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

// ====================== CREATE A PRESCRIPTION (doctor only) ======================
exports.prescribeMedicine = async (req, res) => {
  try {
    if (req.user.role !== "doctor") {
      return res.status(403).json({ success: false, message: "Access denied. Doctors only." });
    }

    const doctorId = req.user.id;
    const { patientId, diagnosis, medicines } = req.body;

    if (!patientId || !diagnosis || !medicines || medicines.length === 0) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const prescription = await Prescription.create({
      doctor: doctorId,
      patient: patientId,
      diagnosis,
      medicines,
    });

    res.status(201).json({
      success: true,
      message: "Prescription created successfully",
      prescription,
    });
  } catch (error) {
    console.error("Error creating prescription:", error);
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

// ====================== GET ALL PRESCRIPTIONS FOR A PATIENT ======================
exports.getPatientPrescriptions = async (req, res) => {
  try {
    const { patientId } = req.params;

    if (!patientId) {
      return res.status(400).json({ success: false, message: "Patient ID is required" });
    }

    const prescriptions = await Prescription.find({ patient: patientId })
      .populate("doctor", "name specialization email")
      .sort({ createdAt: -1 });

    if (!prescriptions.length) {
      return res.status(404).json({ success: false, message: "No prescriptions found for this patient" });
    }

    res.status(200).json({
      success: true,
      message: "Prescriptions retrieved successfully",
      count: prescriptions.length,
      prescriptions,
    });
  } catch (error) {
    console.error("Error fetching prescriptions:", error);
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};
