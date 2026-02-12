// src/sections/Home.jsx
import React, { useState, useEffect } from 'react';
import '../index.css';

// Import your images - adjust paths according to your actual image locations

import image1 from '/images/slides/slide2.jpg';
import image2 from '/images/slides/slide3.jpg';
import image3 from '/images/slides/slide4.jpg';
import image4 from '/images/slides/slide5.jpg';
import image5 from '/images/slides/slide6.jpg';
import image6 from '/images/slides/slide7.jpg';
import image7 from '/images/slides/slide8.jpg';

// If images are in public folder, use these paths instead:
// const image1 = '/images/slide1.jpg';
// etc...

const Home = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Array of background images
    const slides = [
        image1,
        image2,
        image3,
        image4,
        image5,
        image6,
        image7
    ];

    // Auto-play carousel
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
        }, 4000); // Change slide every 4 seconds

        return () => clearInterval(interval);
    }, [slides.length]);

    // Manual navigation
    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const goToPrevSlide = () => {
        setCurrentSlide((prevSlide) => (prevSlide - 1 + slides.length) % slides.length);
    };

    const goToNextSlide = () => {
        setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    };

    return (
        <section id="home" className="home-section">


            <div className="container hero-content-wrapper">
                {/* Video Background */}
                <div className="hero-video-container">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="hero-background-video"
                    >
                        <source src="/bgvid.mp4" type="video/mp4" />

                    </video>
                    <div className="video-overlay"></div>
                </div>


                <div className="hero-content">
                    <div className="company-brand">
                        <h1 className="company-name">
                            <span className="span1">
                                {'FUTURIX'.split('').map((letter, index) => (
                                    <span key={index} style={{ animationDelay: `${index * 0.05}s` }}>
                                        {letter}
                                    </span>
                                ))}
                            </span>
                            <span className="span2">
                                {'TECHNOLOGIES'.split('').map((letter, index) => (
                                    <span key={index} style={{ animationDelay: `${index * 0.03}s` }}>
                                        {letter}
                                    </span>
                                ))}
                                <span className="tm-symbol">™</span>
                            </span>
                        </h1>
                        <div className="brand-underline"></div>
                    </div>

                    <h2 className="hero-content-title">
                        Enabling Business Growth Through Secure and Intelligent Technology Solutions
                    </h2>

                    <p className="tagline">
                        Your Trusted Technology Partner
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