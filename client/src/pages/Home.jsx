import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>
            Welcome to <span>DocBook</span>
          </h1>
          <p>
            Book your doctor appointments online. Fast, easy, and secure healthcare management at your fingertips.
          </p>
          <div className="hero-buttons">
            <Link to="/book" className="btn btn-primary">
              Book Now
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Login
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
