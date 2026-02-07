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
                    <div className="footer-section" style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "0.5rem" }}>
                        <div className="nav-logo" style={{ borderRadius: "5px", maxWidth: "300px", display: "flex", alignItems: "center", gap: "10px" }}>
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
                        <p style={{ alignItems: "start", maxWidth: "300px", fontSize: "1rem" }}>
                            Delivering comprehensive and future-ready IT solutions for modern businesses.
                        </p>
                    </div>



                    <div className="footer-section" style={{ width: "max-content" }}>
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
                    <div className="footer-section">
                        <h4>Our Services</h4>
                        <p className="bullet-point">IT Infrastructure Solutions</p>
                        <p className="bullet-point">Network & Cybersecurity Solutions</p>
                        <p className="bullet-point">Cloud & Business Email Solutions</p>
                        <p className="bullet-point">Customized Application Development</p>
                        <p className="bullet-point">IT Support & Managed Services (AMC)</p>
                    </div>
                    <div className="footer-section">
                        <h4>Contact Information</h4>
                        <span style={{ display: "flex", flexDirection: "row", gap: "5px" }}>
                            <p>Email:</p><p> <a href="mailto:futurixtechnologies9@gmail.com">futurixtechnologies9@gmail.com</a></p>
                        </span>
                        <span style={{ display: "flex", flexDirection: "row", gap: "5px" }}>
                            <p>Tel:</p><p> 02246073366</p>
                        </span>
                        <span style={{ display: "flex", flexDirection: "row", gap: "5px" }}>
                            <p>Phone: </p>
                            <p>+91 9167824563</p>
                        </span>

                        <span style={{ display: "flex", flexDirection: "row", gap: "5px" }}>
                            <p>Address:
                            </p>
                            <p>
                                1103/1104, One Platinum, Sector 15,<br />
                                Above Max Showroom,<br />
                                Belapur – 400614
                            </p>
                        </span>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Futurix Technologies. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;