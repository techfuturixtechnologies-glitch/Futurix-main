// src/components/Navbar.jsx
import React, { useState, useEffect, useRef } from 'react'
import './Navbar.css'
import {
  FaEnvelope,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
  FaXTwitter,
  FaLocationDot
} from 'react-icons/fa6'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navMenuRef = useRef(null)
  const navigate = useNavigate()

  const handleNavigationWithScroll = sectionId => {
    // Close mobile menu
    if (isMenuOpen) {
      setIsMenuOpen(false)
    }

    const isHome = location.pathname === '/'

    switch (sectionId) {
      case 'home':
        if (!isHome) {
          navigate('/')
        } else {
          scrollToSection('home')
        }
        break

      case 'about':
        navigate('/about')
        break

      case 'services':
        navigate('/services')
        break

      case 'careers':
        navigate('/careers')
        break

      case 'teams':
        navigate('/team')
        break

      case 'contact':
        navigate('/contact')
        break

      default:
        // Scroll sections only exist on home page
        if (isHome) {
          scrollToSection(sectionId)
        } else {
          navigate('/', { state: { scrollTo: sectionId } })
        }
        break
    }
  }

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = event => {
      if (navMenuRef.current && !navMenuRef.current.contains(event.target)) {
        setIsMenuOpen(false)
      }
    }

    // Close menu on escape key
    const handleEscapeKey = event => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscapeKey)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscapeKey)
    }
  }, [])

  const scrollToSection = id => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  // Toggle menu function
  const toggleMenu = () => {
    setIsMenuOpen(prev => !prev)
  }

  return (
    <>
      <div className='top-strip'>
        <div className='top-strip-left'>
          {/* Location */}
          <a
            href='https://www.google.com/maps/search/?api=1&query=Futurix+Technologies+Office+No+1103+1104+One+Platinum+Plot+No+8+Sector+15+CBD+Belapur+Navi+Mumbai+400614'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Location'
          >
            <FaLocationDot />
          </a>

          {/* Email */}
          <a href='mailto:sales@futurixtechnologies.in' aria-label='Email'>
            <FaEnvelope />
          </a>

          {/* LinkedIn */}
          <a
            href='https://www.linkedin.com/company/futurix-technologies'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='LinkedIn'
          >
            <FaLinkedinIn />
          </a>

          {/* Instagram */}
          <a
            href='https://www.instagram.com/futurixtechnologies1478'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Instagram'
          >
            <FaInstagram />
          </a>

          {/* Twitter (X) */}
          <a
            href='https://x.com/futurix_1478'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Twitter'
          >
            <FaXTwitter />
          </a>
        </div>

        <div className='top-strip-right'>
          <span className='welcome-text'>Welcome to Futurix</span>
          <button className='lang-btn'>Call Now</button>
        </div>
      </div>
      {/* 🔹 MAIN NAVBAR */}
      <nav className='navbar'>
        <div className='nav-container'>
          <div
            className='nav-logo'
            onClick={() => handleNavigationWithScroll('home')}
          >
            <img
              src='/images/logofuturix.png'
              alt='Futurix Technologies Logo'
              className='logo'
              style={{ height: '10%', width: '10' }}
            />
          </div>

          <button
            className='menu-toggle'
            onClick={toggleMenu}
            aria-label='Toggle menu'
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>

          <ul
            ref={navMenuRef}
            className={`nav-menu ${isMenuOpen ? 'active' : ''}`}
          >
            <li>
              <button onClick={() => handleNavigationWithScroll('home')}>
                Home
              </button>
            </li>
            <li>
              <button onClick={() => handleNavigationWithScroll('about')}>
                About
              </button>
            </li>
            <li>
              <button onClick={() => handleNavigationWithScroll('services')}>
                Services
              </button>
            </li>
            <li>
              <button onClick={() => handleNavigationWithScroll('teams')}>
                Team
              </button>
            </li>
            <li>
              <button onClick={() => handleNavigationWithScroll('contact')}>
                Contact
              </button>
            </li>
            <li>
              <button onClick={() => handleNavigationWithScroll('careers')}>
                Careers
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </>
  )
}

export default Navbar
