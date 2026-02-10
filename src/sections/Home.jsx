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
            {/* Background Carousel */}
            <div className="carousel-container">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
                        style={{
                            backgroundImage: `url(${slide})`,
                        }}
                    />
                ))}

                {/* Overlay for better text readability */}
                <div className="carousel-overlay"></div>

                {/* Navigation Arrows */}
                {/* <button className="carousel-btn prev" onClick={goToPrevSlide}>
                    <span>&#10094;</span>
                </button>
                <button className="carousel-btn next" onClick={goToNextSlide}>
                    <span>&#10095;</span>
                </button> */}

                {/* Dots Indicator */}
                {/* <div className="carousel-dots">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            className={`dot ${index === currentSlide ? 'active' : ''}`}
                            onClick={() => goToSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div> */}
            </div>

            {/* Hero Content */}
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
                        {/* Fallback image if video doesn't load */}
                        {/* <img src="/images/hero-fallback.jpg" alt="Hero Background" /> */}
                    </video>
                    {/* Optional overlay for better text readability */}
                    {/* <div className="video-overlay"></div> */}
                </div>

                <div className="hero-content">
                    <div className='hero-content-title'>Enabling Business Growth Through Secure and Intelligent Technology Solutions</div>
                    <p className="tagline">Your Trusted Technology Partner</p>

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