import React, { useState, useEffect } from "react";
import API from "../api"; // Make sure src/api.js exists
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch doctors and appointments from backend
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");
      try {
        const doctorsRes = await API.get("/doctors");
        const appointmentsRes = await API.get("/appointments"); // You may need to create a route for admin to get all appointments
        setDoctors(doctorsRes.data);
        setAppointments(appointmentsRes.data);
      } catch (err) {
        console.log(err);
        setError("Failed to fetch data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>
      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Loading data...</p>
      ) : (
        <>
          <section>
            <h3>Doctors</h3>
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Specialty</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map((doc) => (
                  <tr key={doc._id}>
                    <td>{doc.name}</td>
                    <td>{doc.specialty || "-"}</td>
                    <td>{doc.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h3>Appointments</h3>
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((app) => (
                  <tr key={app._id}>
                    <td>{app.patient.name}</td>
                    <td>{app.doctor.name}</td>
                    <td>{app.date}</td>
                    <td>{app.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
