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

    return (
        <section id="services" className="services-section">
            <div className="container">
                <h2>Our Services</h2>
                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card">
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;