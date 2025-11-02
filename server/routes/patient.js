const express = require("express");
const {
  getDoctorPatients,
  addPatient,
  prescribeMedicine,
  getPatientPrescriptions,
} = require("../controller/patientController");
const { verifyDoctor } = require("../middleware/auth");

const router = express.Router();

router.get("/my-patients", verifyDoctor, getDoctorPatients);
router.post("/add", verifyDoctor, addPatient);
router.post("/prescribe", verifyDoctor, prescribeMedicine);
router.get("/prescriptions/:patientId", verifyDoctor, getPatientPrescriptions);

module.exports = router;
