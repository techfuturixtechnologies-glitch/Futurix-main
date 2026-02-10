// src/sections/About.jsx
import React from 'react';
import About from '../sections/About';
import Services from '../sections/Services';
import ContactForm from '../sections/Contact';

const AboutPage = () => {
    return (
        <section id="about-main" className="about-section">
            <About />
            <Services />
            <ContactForm />


        </section>
    );
};

export default AboutPage;