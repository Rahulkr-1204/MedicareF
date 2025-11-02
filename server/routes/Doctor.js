const express = require("express");
const router = express.Router();
const Doctor = require("../models/Doctor");
const User = require("../models/User");
const { protect } = require("../middleware/auth"); 


// GET all doctors (for patient booking)
router.get("/", async (req, res) => {
  try {
    const doctors = await User.find({ role: "doctor" }).select("-password");
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET logged-in doctor profile
router.get("/profile", protect, async (req, res) => {
  try {
    if (req.user.role !== "doctor") return res.status(403).json({ message: "Access denied" });
    const doctorProfile = await Doctor.findOne({ user: req.user._id }).populate("user", "-password");
    res.json(doctorProfile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE doctor profile
router.put("/profile", protect, async (req, res) => {
  try {
    if (req.user.role !== "doctor") return res.status(403).json({ message: "Access denied" });

    const { specialty } = req.body;
    const doctor = await Doctor.findOne({ user: req.user._id });

    if (!doctor) {
      const newDoctor = await Doctor.create({ user: req.user._id, specialty });
      return res.json(newDoctor);
    }

    doctor.specialty = specialty || doctor.specialty;
    await doctor.save();
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
