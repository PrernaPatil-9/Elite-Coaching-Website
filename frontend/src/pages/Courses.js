import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Courses.css";

// --- Courses Data (structured same as old project) ---
const allCourses = [
  {
    id: 1,
    category: "Civil Services",
    title: "UPSC Foundation",
    description:
      "Comprehensive preparation for UPSC Civil Services Examination with expert guidance and personalized mentoring.",
    duration: "12 Months",
    fee: "₹45,000",
    features: [
      "Complete GS + CSAT coverage",
      "Current affairs updates",
      "Answer writing practice",
      "Interview preparation",
    ],
    image:
      "https://resize.indiatvnews.com/en/resize/newbucket/1200_-/2024/03/upsc-prelims-2024-1710897501.jpg",
  },
  {
  id: 2,
  category: "Civil Services",
  title: "MPSC Foundation",
  description:
    "Thorough coaching for Maharashtra Public Service Commission (MPSC) exams with expert faculty and structured approach.",
  duration: "12 Months",
  fee: "₹40,000",
  features: [
    "Complete GS + CSAT coverage",
    "State-specific current affairs",
    "MPSC-oriented test series",
    "Interview guidance",
  ],
  image:
    "https://img.etimg.com/thumb/width-1200,height-900,imgsize-123456,resizemode-75,msid-105127818/news/india/mpsc-announces-new-exam-dates.jpg",
},
  {
    id: 3,
    category: "Banking",
    title: "Banking Exams",
    description:
      "Targeted coaching for IBPS, SBI PO/Clerk and other banking examinations with specialized modules.",
    duration: "6 Months",
    fee: "₹25,000",
    features: [
      "Quantitative aptitude",
      "Reasoning ability",
      "English language",
      "Banking awareness",
    ],
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1350&q=80",
  },
  {
    id: 4,
    category: "SSC",
    title: "SSC CGL Coaching",
    description:
      "Focused training for SSC Combined Graduate Level examination with mock tests and performance analysis.",
    duration: "8 Months",
    fee: "₹30,000",
    features: [
      "Tier I & II preparation",
      "Previous year papers",
      "Time management",
      "Sectional cut-off strategy",
    ],
    image:
      "https://educationpost.in/_next/image?url=https%3A%2F%2Fapi.educationpost.in%2Fs3-images%2F1728365001052-20.webp&w=3840&q=75",
  },
  {
    id: 5,
    category: "Defense",
    title: "CDS & NDA Coaching",
    description:
      "Rigorous preparation for CDS and NDA entrance exams with guidance for written tests and SSB interviews.",
    duration: "9 Months",
    fee: "₹40,000",
    features: [
      "SSB Interview training",
      "Physical fitness sessions",
      "GK & Current Affairs",
      "Leadership skills",
    ],
    image:
      "https://i.pinimg.com/736x/76/c9/76/76c9765694caa8ac835846fa5a797294.jpg",
  },
  {
    id: 6,
    category: "Railways",
    title: "RRB NTPC Coaching",
    description:
      "Comprehensive preparation for Railway Recruitment Board NTPC exams with expert faculty support.",
    duration: "7 Months",
    fee: "₹28,000",
    features: [
      "Maths & Reasoning mastery",
      "Previous year paper practice",
      "Mock CBT tests",
      "Exam-oriented study plan",
    ],
    image:
      "https://sabrangindia.in/wp-content/uploads/2024/06/indian-railways-1612445249-1704939791-1711000649.jpg",
  },
];

const Courses = () => {
  const [activeTab, setActiveTab] = useState("All Courses");

  const filteredCourses =
    activeTab === "All Courses"
      ? allCourses
      : allCourses.filter((course) => course.category === activeTab);

  return (
    <div className="elite-coaching-courses">
      {/* ✅ Keep Hero Section same */}
      <section className="courses-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Our Comprehensive Course Catalog</h1>
            <p className="subtitle">
              Find the perfect program to kickstart your career. Our courses are
              designed by experts to help you succeed in competitive exams.
            </p>

            <div className="hero-cta">
              <h2>Ready to Start Your Preparation?</h2>
              <p>
                Join thousands of successful candidates who transformed their
                careers with our courses.
              </p>
              <div className="cta-buttons">
                <Link to="/contact" className="btn-primary">
                  Book Free Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ OLD COURSES SECTION RESTORED */}
      <section className="main-courses">
        <div className="container">
          {/* Section Header */}
          <div className="section-header">
            <h2>Exam Categories</h2>
            <p>We cover all major competitive examinations</p>
          </div>

          {/* Category Tabs */}
          <div className="category-tabs">
            <button
              className={`tab ${activeTab === "All Courses" ? "active" : ""}`}
              onClick={() => setActiveTab("All Courses")}
            >
              All Courses
            </button>
            <button
              className={`tab ${
                activeTab === "Civil Services" ? "active" : ""
              }`}
              onClick={() => setActiveTab("Civil Services")}
            >
              Civil Services
            </button>
            <button
              className={`tab ${activeTab === "Banking" ? "active" : ""}`}
              onClick={() => setActiveTab("Banking")}
            >
              Banking
            </button>
            <button
              className={`tab ${activeTab === "SSC" ? "active" : ""}`}
              onClick={() => setActiveTab("SSC")}
            >
              SSC
            </button>
            <button
              className={`tab ${activeTab === "Defense" ? "active" : ""}`}
              onClick={() => setActiveTab("Defense")}
            >
              Defense
            </button>
            <button
              className={`tab ${activeTab === "Railways" ? "active" : ""}`}
              onClick={() => setActiveTab("Railways")}
            >
              Railways
            </button>
          </div>

          {/* Courses Grid */}
          <div className="courses-grid">
            {filteredCourses.map((course) => (
              <div key={course.id} className="course-card">
                <div className="course-image">
                  <img src={course.image} alt={course.title} />
                </div>
                <div className="course-content">
                  <h3>{course.title}</h3>
                  <p className="course-desc">{course.description}</p>
                  <div className="course-meta">
                    <span>
                      <i className="fas fa-clock"></i> {course.duration}
                    </span>
                    <span>
                      <i className="fas fa-rupee-sign"></i> {course.fee}
                    </span>
                  </div>
                  <div className="course-features">
                    <h4>Key Features:</h4>
                    <ul>
                      {course.features.map((feature, index) => (
                        <li key={index}>
                          <i className="fas fa-check-circle"></i> {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                 <div className="course-actions">
  <Link to="/contact" className="btn-enquire">
    Enquire Now
  </Link>
</div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
