import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BookAppointment from "./pages/BookAppointment";
import DoctorDashboard from "./pages/DoctorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import PatientDashboard from "./pages/PatientDashboard";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";

// 🔒 Protected Route Component
const ProtectedRoute = ({ element: Component, allowedRoles }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    // Redirect user if not authorized for that role
    return <Navigate to="/" replace />;
  }

  return <Component />;
};

const App = () => {
  return (
    <Router>
      <Navbar />
      <div className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/book" element={<BookAppointment />} />

          {/* Role-Based Dashboards */}
          <Route
            path="/doctor-dashboard"
            element={<ProtectedRoute element={DoctorDashboard} allowedRoles={["doctor"]} />}
          />
          <Route
            path="/admin-dashboard"
            element={<ProtectedRoute element={AdminDashboard} allowedRoles={["admin"]} />}
          />
          <Route
            path="/patient-dashboard"
            element={<ProtectedRoute element={PatientDashboard} allowedRoles={["patient"]} />}
          />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
};

export default App;
