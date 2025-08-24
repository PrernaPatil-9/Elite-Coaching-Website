import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Home.css';

// Image URLs
const heroBanner = "https://media.istockphoto.com/id/177400275/photo/graduation.jpg?s=612x612&w=0&k=20&c=Qwj4o5gjMOt5KgnIGdHAjP3sr98WaSNH5RVl3Ij173s=";
const feature1 = "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib-rb-1.2.1&auto=format&fit=crop&w=1350&q=80";
const feature2 = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib-rb-1.2.1&auto=format&fit=crop&w=1350&q=80";
const feature3 = "https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib-rb-1.2.1&auto=format&fit=crop&w=1350&q=80";
const testimonial1 = "https://randomuser.me/api/portraits/women/44.jpg";
const testimonial2 = "https://randomuser.me/api/portraits/men/32.jpg";
const ctaBg = "/images/cta-background.jpg";

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="elite-coaching-home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 style={{ color: "black" }}>
              Unlock Your Potential with &nbsp;
              <span className="highlighted-name">
                <span className="highlight-primary">Elite</span>
                <span className="highlight-secondary">Coaching</span>
              </span>
            </h1>
            <p style={{ color: "black" }}>
              Personalized mentorship from industry experts to help you achieve academic and career excellence.
            </p>
            <div className="hero-buttons">
              <Link to="/courses" className="hero-btn primary-btn">Explore Programs</Link>
              <Link to="/contact" className="hero-btn secondary-btn">Free Consultation</Link>
            </div>
          </div>
          <div className="hero-image">
            <img src={heroBanner} alt="Students learning with Elite Coaching" />
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stat-item" data-aos="fade-up" data-aos-delay="100">
            <h3>500+</h3>
            <p>Students Trained</p>
          </div>
          <div className="stat-item" data-aos="fade-up" data-aos-delay="200">
            <h3>98%</h3>
            <p>Success Rate</p>
          </div>
          <div className="stat-item" data-aos="fade-up" data-aos-delay="300">
            <h3>50+</h3>
            <p>Expert Coaches</p>
          </div>
          <div className="stat-item" data-aos="fade-up" data-aos-delay="400">
            <h3>10+</h3>
            <p>Years Experience</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>Our Key Features</h2>
            <p>What makes Elite Coaching different</p>
          </div>
          <div className="features-grid">
            <div className="feature-card" data-aos="zoom-in" data-aos-delay="100">
              <div className="feature-img">
                <img src={feature1} alt="Personalized Learning" />
              </div>
              <h3>Personalized Learning</h3>
              <p>Customized learning paths tailored to your specific goals and learning style.</p>
            </div>
            <div className="feature-card" data-aos="zoom-in" data-aos-delay="200">
              <div className="feature-img">
                <img src={feature2} alt="Expert Mentors" />
              </div>
              <h3>Expert Mentors</h3>
              <p>Learn from industry professionals with proven track records in their fields.</p>
            </div>
            <div className="feature-card" data-aos="zoom-in" data-aos-delay="300">
              <div className="feature-img">
                <img src={feature3} alt="Cutting-edge Curriculum" />
              </div>
              <h3>Cutting-edge Curriculum</h3>
              <p>Modern courses designed to keep you ahead of the competition.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2>What Our Students Say</h2>
            <p>Success stories from our community</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card" data-aos="fade-right">
              <div className="testimonial-content">
                <p>"Elite Coaching helped me land my dream job at Google. The interview preparation was exceptional!"</p>
                <div className="testimonial-author">
                  <img src={testimonial1} alt="Alex Johnson" />
                  <div className="author-info">
                    <h4>Alex Johnson</h4>
                    <p>Software Engineer, Google</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="testimonial-card" data-aos="fade-left">
              <div className="testimonial-content">
                <p>"I went from failing my classes to graduating with honors thanks to my Elite mentor."</p>
                <div className="testimonial-author">
                  <img src={testimonial2} alt="Sarah Williams" />
                  <div className="author-info">
                    <h4>Sarah Williams</h4>
                    <p>Honors Graduate, Stanford</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="cta"
        style={{
          background: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${ctaBg}) center/cover no-repeat`,
          color: "white"
        }}
      >
        <div className="container">
          <h2>Ready to Transform Your Future?</h2>
          <p>Join hundreds of successful students who achieved their goals with our help.</p>
          <Link to="/contact" className="btn-primary">Get Started Today</Link>
        </div>
      </section>

    
      
    </div>
  );
};

export default Home;