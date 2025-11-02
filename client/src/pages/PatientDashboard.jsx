import React, { useEffect, useState } from "react";
import API from "../api";
import "./PatientDashboard.css";

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resApp = await API.get("/appointments/my-appointments");
        const resPres = await API.get("/prescriptions/my-prescriptions");
        setAppointments(resApp.data);
        setPrescriptions(resPres.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="patient-dashboard">
      <h2>My Dashboard</h2>

      <section>
        <h3>My Appointments</h3>
        {appointments.length === 0 ? (
          <p>No appointments found.</p>
        ) : (
          <table className="patient-table">
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Date</th>
                <th>Status</th>
                <th>Fee</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a._id}>
                  <td>{a.doctor.name}</td>
                  <td>{a.date}</td>
                  <td>{a.status}</td>
                  <td>₹{a.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section>
        <h3>My Prescriptions</h3>
        {prescriptions.length === 0 ? (
          <p>No prescriptions found.</p>
        ) : (
          <table className="patient-table">
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Medicine</th>
                <th>Dosage</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {prescriptions.map((p) => (
                <tr key={p._id}>
                  <td>{p.doctor.name}</td>
                  <td>{p.medicine}</td>
                  <td>{p.dosage}</td>
                  <td>{p.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
};

export default PatientDashboard;
