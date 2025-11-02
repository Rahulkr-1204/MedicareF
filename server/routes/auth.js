const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Doctor = require("../models/Doctor");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// 🔐 Helper function to generate JWT
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

//
// ====================== USER AUTH ======================
//

// 🧾 Register User
router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "patient", // default role is patient
    });

    const token = generateToken(user._id, user.role);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user,
      token,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 🔑 Login User
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ success: false, message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ success: false, message: "Invalid credentials" });

    const token = generateToken(user._id, user.role);

    res.json({
      success: true,
      message: "Login successful",
      user,
      token,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

//
// ====================== DOCTOR AUTH ======================
//

// 👨‍⚕️ Register Doctor
router.post("/doctor/register", async (req, res) => {
  const { name, email, password, specialization } = req.body;

  try {
    const existingDoctor = await Doctor.findOne({ email });
    if (existingDoctor)
      return res.status(400).json({ message: "Doctor already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const doctor = await Doctor.create({
      name,
      email,
      password: hashedPassword,
      specialization,
    });

    const token = generateToken(doctor._id, "doctor");

    res.status(201).json({
      success: true,
      message: "Doctor registered successfully",
      doctor,
      token,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// 👨‍⚕️ Login Doctor
router.post("/doctor/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const doctor = await Doctor.findOne({ email });
    if (!doctor)
      return res.status(400).json({ success: false, message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, doctor.password);
    if (!isMatch)
      return res.status(400).json({ success: false, message: "Invalid credentials" });

    const token = generateToken(doctor._id, "doctor");

    res.json({
      success: true,
      message: "Doctor login successful",
      doctor,
      token,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
