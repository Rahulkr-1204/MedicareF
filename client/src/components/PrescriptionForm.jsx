import React, { useState } from "react";
import { prescribeMedicine } from "../api/api";
import { useParams } from "react-router-dom";
import "./PrescriptionForm.css";

const PrescriptionForm = () => {
  const { patientId } = useParams();
  const [form, setForm] = useState({
    medicineName: "",
    dosage: "",
    instructions: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await prescribeMedicine({ patient: patientId, ...form });
      setMessage("✅ Prescription added successfully!");
      setForm({ medicineName: "", dosage: "", instructions: "" });
    } catch (err) {
      setMessage("❌ Error adding prescription");
    }
  };

  return (
    <div className="prescription-container">
      <h2>Prescribe Medicine</h2>
      {message && <p className="status-message">{message}</p>}
      <form onSubmit={handleSubmit} className="prescription-form">
        <input
          type="text"
          name="medicineName"
          placeholder="Medicine Name"
          value={form.medicineName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="dosage"
          placeholder="Dosage (e.g. 500mg twice daily)"
          value={form.dosage}
          onChange={handleChange}
          required
        />
        <textarea
          name="instructions"
          placeholder="Instructions (e.g. after food)"
          value={form.instructions}
          onChange={handleChange}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default PrescriptionForm;
