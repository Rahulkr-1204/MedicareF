const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");
const User = require("../models/User");
const { protect } = require("../middleware/auth");

// CREATE a new appointment (Patient)
router.post("/", protect, async (req, res) => {
  try {
    if (req.user.role !== "patient")
      return res.status(403).json({ message: "Only patients can book" });

    const { doctorId, date, time, fee } = req.body;

    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor: doctorId,
      date,
      time,
      fee,
      status: "Pending", // default status
    });

    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET appointments for logged-in patient
router.get("/my-appointments", protect, async (req, res) => {
  try {
    if (req.user.role !== "patient") return res.status(403).json({ message: "Access denied" });

    const appointments = await Appointment.find({ patient: req.user._id }).populate(
      "doctor",
      "name specialty email"
    );
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET appointments for logged-in doctor
router.get("/doctor-appointments", protect, async (req, res) => {
  try {
    if (req.user.role !== "doctor") return res.status(403).json({ message: "Access denied" });

    const appointments = await Appointment.find({ doctor: req.user._id }).populate(
      "patient",
      "name email"
    );
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET all appointments (Admin)
router.get("/", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });

    const appointments = await Appointment.find()
      .populate("patient", "name email")
      .populate("doctor", "name specialty email");

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE appointment status (Doctor/Admin)
router.put("/:id/status", protect, async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) return res.status(404).json({ message: "Appointment not found" });

    // Doctor can update only their appointments
    if (req.user.role === "doctor" && appointment.doctor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }

    // Admin can update any appointment
    appointment.status = status || appointment.status;
    await appointment.save();
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
