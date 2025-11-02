import React, { useState, useEffect } from "react";
import { getDoctorPatients, getDoctorPrescriptions, prescribeMedicine, getAppointments } from "../api";

import "./DoctorDashboard.css";

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [medicineName, setMedicineName] = useState("");
  const [dosage, setDosage] = useState("");
  const [instructions, setInstructions] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch doctor data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");
      try {
        const [appsRes, patientsRes, presRes] = await Promise.all([
          getAppointments(),
          getDoctorPatients(),
          getDoctorPrescriptions(),
        ]);
        setAppointments(appsRes.data);
        setPatients(patientsRes.data);
        setPrescriptions(presRes.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load data.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Handle prescription form submit
  const handlePrescribe = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!selectedPatient || !medicineName || !dosage) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      await prescribeMedicine({
        patient: selectedPatient,
        medicineName,
        dosage,
        instructions,
      });
      setSuccess("Prescription added successfully!");
      setMedicineName("");
      setDosage("");
      setInstructions("");
      setSelectedPatient("");

      const updatedPres = await getDoctorPrescriptions();
      setPrescriptions(updatedPres.data);
    } catch (err) {
      console.error(err);
      setError("Failed to add prescription.");
    }
  };

  // Calculate earnings
  const totalEarnings = appointments.reduce(
    (acc, curr) => (curr.status === "Confirmed" ? acc + curr.fee : acc),
    0
  );

  return (
    <div className="doctor-dashboard">
      <h2>Doctor Dashboard</h2>
      {loading && <p>Loading data...</p>}
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      {/* Earnings */}
      <section className="section">
        <h3>Total Earnings: ₹{totalEarnings}</h3>
      </section>

      {/* Appointments */}
      <section className="section">
        <h3>Your Appointments</h3>
        <table className="appointments-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Date</th>
              <th>Time</th>
              <th>Fee</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((app) => (
              <tr key={app._id}>
                <td>{app.patient?.name || "N/A"}</td>
                <td>{app.date}</td>
                <td>{app.time || "-"}</td>
                <td>₹{app.fee}</td>
                <td>{app.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Prescribe Medicine Form */}
      <section className="section">
        <h3>Prescribe Medicine</h3>
        <form className="prescribe-form" onSubmit={handlePrescribe}>
          <label>Patient:</label>
          <select
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
          >
            <option value="">-- Select Patient --</option>
            {patients.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </select>

          <label>Medicine Name:</label>
          <input
            type="text"
            value={medicineName}
            onChange={(e) => setMedicineName(e.target.value)}
            placeholder="e.g., Paracetamol"
          />

          <label>Dosage:</label>
          <input
            type="text"
            value={dosage}
            onChange={(e) => setDosage(e.target.value)}
            placeholder="e.g., 500mg twice a day"
          />

          <label>Instructions:</label>
          <textarea
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="Any special instructions..."
          ></textarea>

          <button type="submit">Add Prescription</button>
        </form>
      </section>

      {/* Prescription List */}
      <section className="section">
        <h3>Your Prescriptions</h3>
        <table className="appointments-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Medicine</th>
              <th>Dosage</th>
              <th>Instructions</th>
            </tr>
          </thead>
          <tbody>
            {prescriptions.map((pre) => (
              <tr key={pre._id}>
                <td>{pre.patient?.name || "N/A"}</td>
                <td>{pre.medicineName}</td>
                <td>{pre.dosage}</td>
                <td>{pre.instructions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default DoctorDashboard;
