import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">DocBook</h2>

      <div className="nav-links">
        {!token ? (
          <>
            <Link to="/">Home</Link>
            <Link to="/book">Book</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            {user?.role === "patient" && (
              <Link to="/patient-dashboard">Dashboard</Link>
            )}
            {user?.role === "doctor" && (
              <Link to="/doctor-dashboard">Dashboard</Link>
            )}
            {user?.role === "admin" && (
              <Link to="/admin-dashboard">Dashboard</Link>
            )}
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
