import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import your pages
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Contact from './pages/Contact';
import AdminMessages from './pages/AdminMessages';
import Login from './pages/Login';
import Register from './pages/Register';
import ResetPassword from './pages/ResetPassword';
import ForgotPassword from './pages/ForgotPassword';
import WhatsAppChat from './pages/WhatsAppChat';

// Import your components
import ScrollToTop from './components/ScrollToTop';
import ScrollToTopButton from './components/ScrollToTopButton';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar'; // ✅ IMPORT THE NEW NAVBAR
import Footer from './components/Footer'; 
// Import your CSS files from the 'src' directory
import './components/Navbar.css'; // ✅ Path updated

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <ScrollProgress />
      <ScrollToTopButton />
      <WhatsAppChat />

      {/* ✅ Your new, self-contained Navbar */}
      <Navbar />

      <main style={{ paddingTop: '70px' }}> {/* Add padding to prevent content from hiding behind the fixed navbar */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/messages" element={<AdminMessages />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Routes>
      </main>
       <Footer />
    </Router>
  );
};

export default App;