// src/components/Navbar.jsx
import React, { useState, useEffect, useRef } from 'react';
import './Navbar.css';
import {
  FaEnvelope,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
  FaXTwitter,
  FaLocationDot
} from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navMenuRef = useRef(null);
  const navigate = useNavigate();


  const handleNavigationWithScroll = (sectionId) => {
    // Close mobile menu if open
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }

    if (location.pathname === '/') {
      // Already on home page, use the existing scrollToSection function
      scrollToSection(sectionId);
    }
    if (sectionId === 'careers') {
      navigate('/careers');
      // Already on home page, use the existing scrollToSection function
      scrollToSection(sectionId);
    }
    else if (sectionId === 'about') {
      navigate('/about');
      // Already on home page, use the existing scrollToSection function
      scrollToSection(sectionId);
    }
    else if (sectionId === 'teams') {
      navigate('/team');
      // Already on home page, use the existing scrollToSection function
      scrollToSection(sectionId);
    }
    else if (sectionId === 'contact') {
      navigate('/contact');
      // Already on home page, use the existing scrollToSection function
      scrollToSection(sectionId);
    }
    else if (sectionId === 'services') {
      navigate('/services');
      // Already on home page, use the existing scrollToSection function
      scrollToSection(sectionId);
    }
    else {
      // On other pages, navigate to home with scroll target in state
      navigate('/', { state: { scrollTo: sectionId } });
    }
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navMenuRef.current && !navMenuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    // Close menu on escape key
    const handleEscapeKey = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscapeKey);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  // Toggle menu function
  const toggleMenu = () => {
    setIsMenuOpen(prev => !prev);
  };

  return (
    <>
      {/* 🔹 TOP SOCIAL STRIP */}
      <div className="top-strip">
        <div className="top-strip-left">
          <FaLocationDot />
          <FaEnvelope />
          <FaFacebookF />
          <FaLinkedinIn />
          <FaInstagram />
          <FaWhatsapp />
          <FaXTwitter />
        </div>

        <div className="top-strip-right">
          <span className="welcome-text">Welcome to Futurix</span>
          <button className="lang-btn">Call Now</button>
        </div>
      </div>

      {/* 🔹 MAIN NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <img
              src="/images/logofuturix.png"
              alt="Futurix Technologies Logo"
              className="logo"
              style={{ height: "10%", width: "10" }}
            />
          </div>

          <button
            className="menu-toggle"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>

          <ul
            ref={navMenuRef}
            className={`nav-menu ${isMenuOpen ? 'active' : ''}`}
          >
            <li><button onClick={() => handleNavigationWithScroll('home')}>Home</button></li>
            <li><button onClick={() => handleNavigationWithScroll('about')}>About</button></li>
            <li><button onClick={() => handleNavigationWithScroll('services')}>Services</button></li>
            <li><button onClick={() => handleNavigationWithScroll('teams')}>Team</button></li>
            <li><button onClick={() => handleNavigationWithScroll('contact')}>Contact</button></li>
            <li><button onClick={() => handleNavigationWithScroll('careers')}>Careers</button></li>
            {/* Add Careers button if you want it too */}
          </ul>


        </div>
      </nav>
    </>
  );
};

export default Navbar;