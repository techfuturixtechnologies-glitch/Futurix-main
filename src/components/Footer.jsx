// src/components/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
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
                            <li><button onClick={() => document.getElementById('home').scrollIntoView({ behavior: 'smooth' })}>Home</button></li>
                            <li><button onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>About</button></li>
                            <li><button onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}>Services</button></li>
                            <li><button onClick={() => document.getElementById('teams').scrollIntoView({ behavior: 'smooth' })}>Team</button></li>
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