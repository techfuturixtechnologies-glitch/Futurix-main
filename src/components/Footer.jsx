// src/components/Footer.jsx
import React from 'react';
import './Footer.css';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
    const navigate = useNavigate();
    const handleNavigationWithScroll = (sectionId) => {
        if (location.pathname === '/') {
            // Already on home page, just scroll
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        } else {
            // Navigate to home page first, then scroll after page loads
            navigate('/');

            // Wait a bit for the home page to load, then scroll
            setTimeout(() => {
                document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
    };
    return (
        <footer className="footer" id="contact">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>Futurix Technologies</h3>
                        <p className="tagline">Your Trusted Technology Partner</p>
                        <p>
                            Delivering comprehensive and future-ready IT solutions for modern businesses.
                        </p>
                    </div>

                    <div className="footer-section">
                        <h4>Contact Information</h4>
                        <p>📧 <a href="mailto:futurixtechnologies9@gmail.com">futurixtechnologies9@gmail.com</a></p>
                        <p>📞 02246073366</p>
                        <p>📱 +91 9167824563</p>
                    </div>

                    <div className="footer-section">
                        <h4>Registered Office</h4>
                        <p>
                            1103/1104, One Platinum, Sector 15,<br />
                            Above Max Showroom,<br />
                            Belapur – 400614
                        </p>
                    </div>

                    <div className="footer-section">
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
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Futurix Technologies. All rights reserved.</p>
                    <p>Domain: www.futurixtechnologies.in</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;