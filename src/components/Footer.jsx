// src/components/Footer.jsx
import React from 'react';
import './Footer.css';
import { useNavigate } from 'react-router-dom';
import { FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaLocationDot, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
    const navigate = useNavigate();

    const handleNavigationWithScroll = (sectionId) => {
        if (window.location.pathname === '/') {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        } else {
            navigate('/');
            setTimeout(() => {
                document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
    };

    return (
        <footer className="footer" id="contact">
            <div className="container">
                <div className="footer-content">
                    {/* Logo and Description */}
                    <div className="footer-section footer-logo-section">
                        <div className="footer-logo">
                            <img
                                src="/images/logofuturix.png"
                                alt="Futurix Technologies Logo"
                                className="logo"
                                style={{ height: "10%", width: "10" }}
                            />
                        </div>
                        <p className="company-description">
                            Delivering comprehensive and future-ready IT solutions for modern businesses.
                        </p>

                        {/* Social Media Icons (Optional - Modern websites often have these) */}
                        <div className="social-icons">
                            <a href="#" className="social-icon" aria-label="LinkedIn">
                                <FaLinkedinIn />
                            </a>
                            <a href="#" className="social-icon" aria-label="Twitter">
                                <FaXTwitter />
                            </a>
                            <a href="#" className="social-icon" aria-label="Facebook">
                                <FaFacebookF />
                            </a>
                            <a href="#" className="social-icon" aria-label="Instagram">
                                <FaInstagram />
                            </a>
                        </div>


                    </div>

                    {/* Quick Links and Services in one row on desktop, stacked on mobile */}
                    <div className="footer-links-container">
                        <div className="footer-section footer-links">
                            <h4>Quick Links</h4>
                            <ul>
                                <li>
                                    <button onClick={() => handleNavigationWithScroll('home')}>Home</button>
                                </li>
                                <li>
                                    <button onClick={() => handleNavigationWithScroll('about')}>About</button>
                                </li>
                                <li>
                                    <button onClick={() => handleNavigationWithScroll('services')}>Services</button>
                                </li>
                                <li>
                                    <button onClick={() => handleNavigationWithScroll('teams')}>Team</button>
                                </li>
                                <li>
                                    <button onClick={() => navigate('/careers')}>Join Our Team</button>
                                </li>
                            </ul>
                        </div>

                        <div className="footer-section footer-services">
                            <h4>Our Services</h4>
                            <p className="bullet-point">IT Infrastructure Solutions</p>
                            <p className="bullet-point">Network & Cybersecurity Solutions</p>
                            <p className="bullet-point">Cloud & Business Email Solutions</p>
                            <p className="bullet-point">Customized Application Development</p>
                            <p className="bullet-point">IT Support & Managed Services (AMC)</p>
                        </div>
                    </div>

                    {/* Contact Information */}
                    <div className="footer-section footer-contact">
                        <h4>Contact Information</h4>
                        <div className="contact-info">
                            <div className="contact-item">
                                <span className="contact-label">Email:</span>
                                <a href="mailto:futurixtechnologies9@gmail.com">futurixtechnologies9@gmail.com</a>
                            </div>
                            <div className="contact-item">
                                <span className="contact-label">Tel:</span>
                                <span>02246073366</span>
                            </div>
                            <div className="contact-item">
                                <span className="contact-label">Phone:</span>
                                <span>+91 9167824563</span>
                            </div>
                            <div className="contact-item">
                                <span className="contact-label">Address:</span>
                                <address>
                                    1103/1104, One Platinum, Sector 15,<br />
                                    Above Max Showroom,<br />
                                    Belapur – 400614
                                </address>
                            </div>
                        </div>


                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Futurix Technologies. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <a href="/privacy-policy">Privacy Policy</a>
                        <a href="/terms-of-service">Terms of Service</a>
                        <a href="/cookies-policy">Cookies Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;