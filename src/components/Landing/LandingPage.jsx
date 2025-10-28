import React from "react";
import { Link } from "react-router-dom";
import WaveHero from "../../shared-assets/wave.svg";
import CircleLarge from "../../shared-assets/circle-large.svg";
import CircleSmall from "../../shared-assets/circle-small.svg";
import Header from "../Layout/Header";
import Footer from "../Layout/Footer";
import "./LandingPage.css";

const LandingPage = () => {
  return (
    <div className="landing-container">
      <Header />

      <section className="hero">
        <div className="hero-content">
          <h1>Streamline Your Support Process</h1>
          <p>
            Efficient ticket management with real-time updates, powerful
            analytics, and seamless team collaboration.
          </p>
          <div className="hero-buttons">
            <Link to="/auth/signup" className="btn-primary">
              Start Free Trial
            </Link>
            <Link to="/auth/login" className="btn-tetiary">
              Login
            </Link>
          </div>
        </div>

        {/* Decorative Circles */}
        <div className="hero-graphics">
          <img src={CircleLarge} alt="" className="circle circle-1" />
          <img src={CircleSmall} alt="" className="circle circle-2" />
        </div>
      </section>

        {/* Wave Background */}
        <div className="wave-background">
          <img src={WaveHero} alt="Wave background" />
        </div>

      <section className="features">
        <div className="container">
          <h2>Powerful Features</h2>
          <div className="feature-cards">
            <div className="feature-card">
              <h3>Real-time Updates</h3>
              <p>
                Get instant notifications and status updates for all your
                support tickets with live tracking.
              </p>
            </div>
            <div className="feature-card">
              <h3>Advanced Analytics</h3>
              <p>
                Track performance metrics, response times, and resolution rates
                with detailed reports.
              </p>
            </div>
            <div className="feature-card">
              <h3>Team Collaboration</h3>
              <p>
                Work together seamlessly with role-based access and team
                assignment features.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
