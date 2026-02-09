// src/sections/About.jsx
import React from 'react';
import '../index.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <div className="about-title "style={{textAlign:"center"}}>About Futurix Technologies</div>
                <div className="about-content">
                    <p>
                        Futurix Technologies was established with a vision to become a trusted technology partner
                        for businesses across industries. Our approach is centered on understanding client requirements,
                        delivering high-quality solutions, and building long-term partnerships based on trust and transparency.
                    </p>
                    <p>
                        We are driven by core values of integrity, innovation, and continuous improvement. With our
                        experienced leadership and dedicated team, we deliver secure, scalable, and future-ready
                        technology solutions that drive business growth.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;