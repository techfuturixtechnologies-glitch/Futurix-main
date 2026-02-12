// src/sections/Services.jsx
import React from 'react';
import '../index.css';
import { useNavigate } from 'react-router-dom';
import {
    FaServer,
    FaShieldAlt,
    FaCloud,
    FaCode,
    FaHeadset,
    FaUsers,
    FaUserTie,
    FaHandshake,
    FaCogs,
    FaLifeRing
} from 'react-icons/fa';

import {
    InfrastructureIcon,
    SecurityIcon,
    CloudIcon,
    CodeIcon,
    SupportIcon,
    PeopleIcon,
    ExpertiseIcon,
    TrustIcon,
    CustomizedIcon,
    NetworkingIcon
} from "../components/ServicesIcons";



const Services = () => {
    const navigate = useNavigate();

    const handleNavigationWithScroll = (sectionId) => {
        // Close mobile menu if open

        if (location.pathname === '/') {
            // Already on home page, use the existing scrollToSection function
            scrollToSection(sectionId);
        }
        if (sectionId == 'contact') {
            navigate('/contact')
            // Already on home page, use the existing scrollToSection function
            scrollToSection(sectionId);
        }
        else {
            // On other pages, navigate to home with scroll target in state
            navigate('/', { state: { scrollTo: sectionId } });
        }
    };

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMenuOpen(false);
    };


    const services = [
        {
            title: "IT Infrastructure Solutions",
            description:
                "Design, deployment, and management of resilient IT infrastructure that supports business continuity, scalability, and operational efficiency.",
            icon: <InfrastructureIcon />
        },
        {
            title: " Cybersecurity Solutions",
            description:
                "Comprehensive networking and security services including firewalls, endpoint protection, access control, and data security to safeguard critical business assets.",
            icon: <SecurityIcon />
        },
        {
            title: "Cloud & Business Email Solutions",
            description:
                "Secure cloud services and professional business email solutions enabling collaboration, flexibility, and seamless communication.",
            icon: <CloudIcon />
        },
        {
            title: "Customized Application Development",
            description:
                "Development of tailor-made web and business applications aligned with specific operational workflows and organizational objectives.",
            icon: <CodeIcon />
        },
        {
            title: "IT Support & Managed Services (AMC)",
            description:
                "Proactive IT support, maintenance, and managed services ensuring uninterrupted operations and optimized system performance.",
            icon: <SupportIcon />
        },
        {
            title: "Networking Solutions",
            description:
                "Design and implementation of secure, high-performance network infrastructure including LAN, WAN, Wi-Fi, and VPN solutions. Ensuring reliable connectivity, optimized data flow, and scalability to support growing business operations.",
            icon: <NetworkingIcon />
        }
    ];


    const whyWorkWithUs = [
        {
            title: 'People-Driven Approach',
            description: 'We believe technology succeeds when it is backed by the right people. Our team is approachable, responsive, and committed to understanding client needs in depth.',
            icon: <PeopleIcon />
        },
        {
            title: 'Experience & Expertise',
            description: 'With strong leadership and hands-on technical expertise, we bring industry best practices and proven methodologies to every project.',
            icon: <ExpertiseIcon />
        },
        {
            title: 'Trust & Transparency',
            description: 'We value long-term relationships built on honesty, clear communication, and transparent pricing and processes.',
            icon: <TrustIcon />
        },
        {
            title: 'Customized Solutions',
            description: 'We do not follow a one-size-fits-all approach. Every solution is tailored to meet specific business requirements and operational goals.',
            icon: <CustomizedIcon />
        },
        {
            title: 'Reliable Support',
            description: 'From implementation to ongoing support, our team remains engaged to ensure continuity, security, and performance.',
            icon: <SupportIcon /> 
        }
    ];

    return (
        <div className="services-page" id='services'>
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
                    <div className="services-grid">
                        {services.map((service, index) => (
                            <div key={index} className="service-card">
                                <div className='benefit-header' >
                                    <span className="benefit-illustration">
                                        {service.icon}
                                    </span>

                                    <div style={{ textAlign: "left", fontWeight: "bold", fontSize: "1.3rem" }} >{service.title}</div>
                                    <div />
                                </div>
                                <p style={{ textAlign: "justify" }}>{service.description}</p>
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
                            <div key={index} className="service-card">
                                <div className="benefit-header" >

                                    <span className="benefit-illustration">
                                        {benefit.icon}
                                    </span>

                                    <div style={{ textAlign: "left", fontWeight: "bold", fontSize: "1.3rem" }} >{benefit.title}</div>
                                </div>
                                <p style={{ textAlign: "justify" }}>{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            {/* <section className="services-cta">
                <div className="container">
                    <h2>Ready to Transform Your IT Infrastructure?</h2>
                    <p>Contact us today to discuss how our services can support your business goals.</p>
                    <button className="cta-button" onClick={() => handleNavigationWithScroll('contact')

                    }>
                        Get In Touch
                    </button>
                </div>
            </section > */}
        </div >
    );
};

export default Services;