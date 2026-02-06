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

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navMenuRef = useRef(null);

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
              src="/images/futurix-logo.png"
              alt="Futurix Technologies Logo"
              className="logo"
            />
            <h1 className="logo-text">
              <span className="futurix">FUTURIX</span>
              <span className="technologies">TECHNOLOGIES</span>
            </h1>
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
            <li><button onClick={() => scrollToSection('home')}>Home</button></li>
            <li><button onClick={() => scrollToSection('about')}>About</button></li>
            <li><button onClick={() => scrollToSection('services')}>Services</button></li>
            <li><button onClick={() => scrollToSection('teams')}>Team</button></li>
            <li><button onClick={() => scrollToSection('contact')}>Contact</button></li>
          </ul>

          
        </div>
      </nav>
    </>
  );
};

export default Navbar;