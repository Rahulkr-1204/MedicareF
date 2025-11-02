import React from "react";
import "./DoctorCard.css";

const DoctorCard = ({ doctor, onBook }) => {
  if (!doctor) return null;

  return (
    <div className="doctor-card">
      <div className="doctor-info">
        <h3>{doctor.name}</h3>
        <p><strong>Specialty:</strong> {doctor.specialty || "General Practitioner"}</p>
        <p><strong>Email:</strong> {doctor.email}</p>
        <p><strong>Experience:</strong> {doctor.experience || "—"} years</p>
        <p><strong>Fee:</strong> ₹{doctor.fee || 500}</p>
      </div>

      {onBook && (
        <button className="book-btn" onClick={() => onBook(doctor)}>
          Book Appointment
        </button>
      )}
    </div>
  );
};

export default DoctorCard;
