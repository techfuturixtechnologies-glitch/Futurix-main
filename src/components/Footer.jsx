// src/components/Footer.jsx
import React, { useRef, useState } from 'react'
import './Footer.css'
import { useNavigate } from 'react-router-dom'
import {
  FaEnvelope,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter
} from 'react-icons/fa6'

const Footer = () => {
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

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

  const scrollToSection = id => {
    const element = document.getElementById(id)

    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <footer className='footer' id='footer'>
      <div className='container'>
        <div className='footer-content'>
          {/* Logo and Description */}
          <div className='footer-section footer-logo-section'>
            <div
              className='footer-logo'
              onClick={() => handleNavigationWithScroll('home')}
            >
              <img
                src='/images/logofuturix.png'
                alt='Futurix Technologies Logo'
                className='logo'
                style={{ height: '10%', width: '10%' }}
              />
            </div>
            <p className='company-description'>
              Delivering comprehensive and future-ready IT solutions for modern
              businesses.
            </p>

            {/* Social Media Icons */}
            <div className='social-icons'>
              <a
                href='https://www.linkedin.com/company/futurix-technologies'
                target='_blank'
                rel='noopener noreferrer'
                className='social-icon'
                aria-label='LinkedIn'
              >
                <FaLinkedinIn />
              </a>

              <a
                href='https://x.com/futurix_1478'
                target='_blank'
                rel='noopener noreferrer'
                className='social-icon'
                aria-label='Twitter'
              >
                <FaXTwitter />
              </a>

              <a
                href='https://www.instagram.com/futurixtechnologies1478'
                target='_blank'
                rel='noopener noreferrer'
                className='social-icon'
                aria-label='Instagram'
              >
                <FaInstagram />
              </a>

              {/* YouTube */}
              <a
                href='https://www.youtube.com/@FuturixTechnologies'
                target='_blank'
                rel='noopener noreferrer'
                className='social-icon'
                aria-label='YouTube'
              >
                <FaYoutube />
              </a>

              {/* Email */}
              <a
                href='mailto:sales@futurixtechnologies.in'
                className='social-icon'
                aria-label='Email'
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          {/* Quick Links and Services in one row on desktop, stacked on mobile */}
          <div className='footer-links-container'>
            <div className='footer-section footer-links'>
              <h4>Quick Links</h4>
              <ul>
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
                  <button
                    onClick={() => handleNavigationWithScroll('services')}
                  >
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

            <div className='footer-section footer-services'>
              <h4>Our Services</h4>
              <p className='bullet-point'>IT Infrastructure Solutions</p>
              <p className='bullet-point'>Network & Cybersecurity Solutions</p>
              <p className='bullet-point'>Cloud & Business Email Solutions</p>
              <p className='bullet-point'>Customized Application Development</p>
              <p className='bullet-point'>
                IT Support & Managed Services (AMC)
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className='footer-section footer-contact'>
            <h4>Contact Information</h4>
            <div className='contact-info '>
              <div className='contact-item'>
                <span className='contact-label'>Email:</span>
                <a href='mailto:futurixtechnologies9@gmail.com'>
                  futurixtechnologies9@gmail.com
                </a>
              </div>
              <div className='contact-item'>
                <span className='contact-label'>Tel:</span>
                <span>02246073366</span>
              </div>
              <div className='contact-item'>
                <span className='contact-label'>Phone:</span>
                <span>+91 9167824563</span>
              </div>
              <div className='contact-item'>
                <span className='contact-label'>Address:</span>
                <address>
                  FUTURIX TECHNOLOGIES
                  <br />
                  Office No. 1103/1104, One Platinum Plot No. 8, Sector 15 CBD
                  Belapur, Navi Mumbai – 400614
                  <br />
                  Maharashtra, India
                </address>
              </div>
            </div>
          </div>
        </div>

        <div className='footer-bottom'>
          <p>
            &copy; {new Date().getFullYear()} Futurix Technologies. All rights
            reserved.
          </p>
          {/* <div className="footer-bottom-links">
                        <a href="/privacy-policy">Privacy Policy</a>
                        <a href="/terms-of-service">Terms of Service</a>
                        <a href="/cookies-policy">Cookies Policy</a>
                    </div> */}
        </div>
      </div>
    </footer>
  )
}

export default Footer
