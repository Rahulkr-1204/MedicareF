import React, { useState, useEffect } from "react";
import API from "../api"; // Ensure src/api.js handles axios baseURL
import "./BookAppointment.css";

const BookAppointment = () => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // ✅ Fetch all doctors
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await API.get("/doctors");
        setDoctors(res.data);
      } catch (err) {
        console.error("Error fetching doctors:", err);
        setError("Unable to load doctors at the moment.");
      }
    };
    fetchDoctors();
  }, []);

  // ✅ Handle booking
  const handleBook = async () => {
    if (!selectedDoctor) {
      setError("Please select a doctor.");
      return;
    }
    if (!appointmentDate) {
      setError("Please choose an appointment date.");
      return;
    }

    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      await API.post("/appointments", {
        doctorId: selectedDoctor._id,
        date: appointmentDate,
        fee: selectedDoctor.fee || 500,
      });

      setSuccessMessage(
        `✅ Appointment confirmed with Dr. ${selectedDoctor.name} on ${appointmentDate}`
      );
      setSelectedDoctor(null);
      setAppointmentDate("");
    } catch (err) {
      console.error("Booking failed:", err);
      setError(err.response?.data?.message || "Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-container">
      <h2>Book Your Appointment</h2>

      {error && <p className="error-message">{error}</p>}
      {successMessage && <p className="success-message">{successMessage}</p>}

      <div className="doctor-list">
        {doctors.length === 0 ? (
          <p className="loading-text">Loading doctors...</p>
        ) : (
          doctors.map((doctor) => (
            <div
              key={doctor._id}
              className={`doctor-card ${
                selectedDoctor?._id === doctor._id ? "selected" : ""
              }`}
              onClick={() => setSelectedDoctor(doctor)}
            >
              <h3>{doctor.name}</h3>
              <p><strong>Specialty:</strong> {doctor.specialty || "General"}</p>
              <p><strong>Fee:</strong> ₹{doctor.fee || 500}</p>
            </div>
          ))
        )}
      </div>

      <div className="appointment-form">
        <label>Select Appointment Date:</label>
        <input
          type="date"
          value={appointmentDate}
          onChange={(e) => setAppointmentDate(e.target.value)}
        />

        <button onClick={handleBook} disabled={loading}>
          {loading ? "Booking..." : "Book Appointment"}
        </button>
      </div>
    </div>
  );
};

export default BookAppointment;
