// src/sections/Home.jsx
import React from 'react';
import '../index.css';

const Home = () => {
    return (
        <section id="home" className="home-section">
            <div className="container">
                <div className="hero-content">
                    <h1>Enabling Business Growth Through Secure and Intelligent Technology Solutions</h1>
                    <p className="tagline">Your Trusted Technology Partner</p>
                    <p className="intro">
                        Futurix Technologies provides end-to-end IT solutions tailored to meet evolving business demands.
                        With a focus on reliability, security, and performance, we help organizations streamline operations
                        and achieve their digital transformation goals with confidence.
                    </p>
                    <div className="cta-buttons">
                        <button
                            className="btn-primary"
                            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                        >
                            Get Started
                        </button>
                        <button
                            className="btn-secondary"
                            onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
                        >
                            Our Services
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Home;