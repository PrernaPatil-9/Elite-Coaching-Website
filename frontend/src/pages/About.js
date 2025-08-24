import React from "react";
import { Link } from "react-router-dom";
// We don't need to import Navbar.css here anymore as the main component handles it.
import "./About.css";

// Image URLs
const team1 = "https://randomuser.me/api/portraits/women/47.jpg";
const team2 = "https://randomuser.me/api/portraits/men/41.jpg";
const team3 = "https://randomuser.me/api/portraits/women/52.jpg";

const About = () => {
  return (
    // The duplicate <header> has been completely removed.
    // App.js now provides the correct, consistent navbar for this page.
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <video className="hero-video" autoPlay loop muted playsInline>
          <source src="/videos/class.mp4" type="video/mp4" />
        </video>
        <div className="about-overlay"></div>
        <div className="container hero-content">
          <h1>Welcome to <span>Elite Coaching</span></h1>
          <p>
            We are dedicated to transforming students' lives with expert mentorship,
            personalized learning, and a proven approach to academic and career success.
          </p>
          <div className="hero-stats">
            <div>
              <h3>10+</h3>
              <p>Years of Excellence</p>
            </div>
            <div>
              <h3>500+</h3>
              <p>Successful Students</p>
            </div>
            <div>
              <h3>98%</h3>
              <p>Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="mission-vision">
        <div className="container">
          <div className="mv-card">
            <h2>🎯 Our Mission</h2>
            <p>
              To provide high-quality coaching that nurtures talent, builds confidence,
              and prepares students to excel in academics and beyond.
            </p>
          </div>
          <div className="mv-card">
            <h2>🚀 Our Vision</h2>
            <p>
              To become a globally recognized coaching institute that transforms students
              into future leaders and innovators.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2>Meet Our Expert Coaches</h2>
          <div className="team-grid">
            <div className="team-card">
              <img src={team1} alt="Coach Emily Carter" />
              <h3>Emily Carter</h3>
              <p>Senior Academic Mentor</p>
            </div>
            <div className="team-card">
              <img src={team2} alt="Coach James Wilson" />
              <h3>James Wilson</h3>
              <p>Career Development Coach</p>
            </div>
            <div className="team-card">
              <img src={team3} alt="Coach Sophia Brown" />
              <h3>Sophia Brown</h3>
              <p>Soft Skills Trainer</p>
            </div>
          </div>
        </div>
      </section>

     
    </div>
  );
};

export default About;