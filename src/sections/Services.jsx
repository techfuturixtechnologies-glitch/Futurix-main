// src/sections/Services.jsx
import React from 'react';
import '../index.css';

const Services = () => {
    const services = [
        {
            title: 'IT Infrastructure Solutions',
            description: 'Design, deployment, and management of resilient IT infrastructure that supports business continuity, scalability, and operational efficiency.'
        },
        {
            title: 'Network & Cybersecurity Solutions',
            description: 'Comprehensive networking and security services including firewalls, endpoint protection, access control, and data security to safeguard critical business assets.'
        },
        {
            title: 'Cloud & Business Email Solutions',
            description: 'Secure cloud services and professional business email solutions enabling collaboration, flexibility, and seamless communication.'
        },
        {
            title: 'Customized Application Development',
            description: 'Development of tailor-made web and business applications aligned with specific operational workflows and organizational objectives.'
        },
        {
            title: 'IT Support & Managed Services (AMC)',
            description: 'Proactive IT support, maintenance, and managed services ensuring uninterrupted operations and optimized system performance.'
        }
    ];

    const whyWorkWithUs = [
        {
            title: 'People-Driven Approach',
            description: 'We believe technology succeeds when it is backed by the right people. Our team is approachable, responsive, and committed to understanding client needs in depth.'
        },
        {
            title: 'Experience & Expertise',
            description: 'With strong leadership and hands-on technical expertise, we bring industry best practices and proven methodologies to every project.'
        },
        {
            title: 'Trust & Transparency',
            description: 'We value long-term relationships built on honesty, clear communication, and transparent pricing and processes.'
        },
        {
            title: 'Customized Solutions',
            description: 'We do not follow a one-size-fits-all approach. Every solution is tailored to meet specific business requirements and operational goals.'
        },
        {
            title: 'Reliable Support',
            description: 'From implementation to ongoing support, our team remains engaged to ensure continuity, security, and performance.'
        }
    ];

    return (
        <div className="services-page">
            {/* Hero Section */}
            <section className="services-hero">
                <div className="container">
                    <h1>What We Offer</h1>
                    <p className="hero-subtitle">Comprehensive IT solutions designed to empower your business growth and ensure operational excellence.</p>
                </div>
            </section>

            {/* Services Section */}
            <section className="services-section">
                <div className="container">
                    <div className="section-header">
                        <h2>What We Offer</h2>
                        <p className="section-subtitle">End-to-end IT services that drive efficiency, security, and innovation.</p>
                    </div>
                    <div className="services-grid">
                        {services.map((service, index) => (
                            <div key={index} className="service-card">
                                <div className='benefit-header' style={{ display: "flex", justifyContent: "flex-start", alignItems: "center",gap: "15px" }}>
                                    <div className="benefit-icon" style={{ marginBottom: "0" }}>
                                        <span className="benefit-number">0{index + 1}</span>
                                    </div>
                                    <div style={{ textAlign: "left", fontFamily: "monospace", fontSize: "1rem" }} >{service.title}</div>
                                    <div />
                                </div>
                                <p style={{ textAlign: "left" }}>{service.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Work With Us Section */}
            <section className="why-work-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Why Work With Us</h2>
                        <p className="section-subtitle">Our commitment to excellence and client success sets us apart.</p>
                    </div>
                    <div className="benefits-grid">
                        {whyWorkWithUs.map((benefit, index) => (
                            <div key={index} className="benefit-card">
                                <div className="benefit-header" style={{ display: "flex", justifyContent: "flex-start", alignItems: "center" }}>
                                    <div className="benefit-icon " style={{ marginBottom: "0" }}>
                                        <span className="benefit-number">0{index + 1}</span>
                                    </div>
                                    <div style={{ textAlign: "left", fontFamily: "monospace", fontSize: "1rem" }} >{benefit.title}</div>
                                </div>
                                <p style={{ textAlign: "left" }}>{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="services-cta">
                <div className="container">
                    <h2>Ready to Transform Your IT Infrastructure?</h2>
                    <p>Contact us today to discuss how our services can support your business goals.</p>
                    <button className="cta-button" onClick={() => window.location.href = '/contact'}>
                        Get In Touch
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Services;