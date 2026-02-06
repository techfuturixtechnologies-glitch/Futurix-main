// src/components/Navbar.jsx
import React, { useState } from 'react';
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
import { BsMapFill, BsMarkdown } from 'react-icons/bs';
import { BiSolidLocationPlus } from 'react-icons/bi';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* 🔹 TOP SOCIAL STRIP */}
      <div className="top-strip">
        <div className="top-strip-left">
          <FaLocationDot />
          {/* <FaPhoneAlt /> */}
          <FaEnvelope />
          <FaFacebookF />
          <FaLinkedinIn />
          <FaInstagram />
          <FaWhatsapp />
          {/* <FaSnapchatGhost /> */}
          <FaXTwitter />
        </div>

        <div className="top-strip-right">
          <span className="welcome-text ">Welcome to Futurix</span>
          <button className="lang-btn">Call Now</button>
        </div>
      </div>

      {/* 🔹 MAIN NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <img
              src="/src/assets/futurix-logo.png"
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
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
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
