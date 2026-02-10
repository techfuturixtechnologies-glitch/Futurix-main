// src/pages/CareersPage.jsx
import React from 'react';
import './CareersPage.css'; // Optional styling file

const CareersPage = () => {
    const jobOpenings = [
        {
            id: 1,
            title: "Cybersecurity Analyst",
            department: "Security",
            experience: "3-5 years",
            location: "Mumbai / Remote",
            description: "Monitor and protect enterprise networks, conduct vulnerability assessments, and implement security solutions."
        },
        {
            id: 2,
            title: "Full Stack Developer",
            department: "Development",
            experience: "2-4 years",
            location: "Mumbai",
            description: "Develop and maintain web applications using modern JavaScript frameworks and cloud technologies."
        },
        {
            id: 3,
            title: "Network Engineer",
            department: "Infrastructure",
            experience: "4-6 years",
            location: "Mumbai",
            description: "Design, implement, and maintain network infrastructure for enterprise clients."
        },
        {
            id: 4,
            title: "IT Support Specialist",
            department: "Support",
            experience: "1-3 years",
            location: "Mumbai",
            description: "Provide technical support, troubleshoot issues, and maintain IT systems for clients."
        },
        {
            id: 5,
            title: "Cloud Solutions Architect",
            department: "Cloud",
            experience: "5-8 years",
            location: "Remote",
            description: "Design and implement cloud infrastructure solutions on AWS, Azure, or Google Cloud."
        },
        {
            id: 6,
            title: "Sales Executive",
            department: "Business Development",
            experience: "2-4 years",
            location: "Mumbai",
            description: "Drive business growth by engaging with clients and promoting IT solutions."
        }
    ];

    return (
        <div className="careers-page" id='careers'>
            {/* Hero Section */}
            <section className="careers-hero">
                <div className="container careers-hero">
                    <h1 className="careers-title">Join Our Team</h1>
                    <p className="careers-subtitle">
                        Build Your Career with Futurix Technologies
                    </p>
                </div>
            </section>

            {/* Introduction Section */}
            <section className="intro-section">
                <div className="container">
                    <h2>Why Futurix Technologies?</h2>
                    <p>
                        At Futurix Technologies, we are always looking for passionate, skilled, and motivated
                        individuals who want to grow their careers while working on impactful technology solutions.
                        We believe our people are our greatest strength, and we foster a culture of learning,
                        collaboration, and professional growth.
                    </p>
                    <p>
                        Whether you are an experienced professional or a fresh talent eager to learn,
                        Futurix Technologies offers opportunities to work on diverse projects across
                        IT infrastructure, networking, cybersecurity, cloud solutions, application
                        development, and managed services.
                    </p>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="benefits-section">
                <div className="container">
                    <h2>Why Join Futurix Technologies?</h2>
                    <div className="benefits-grid-careers">
                        <div className="benefit-card">
                            <div className="benefit-icon">🤝</div>
                            <h3>Collaborative Environment</h3>
                            <p>Work in a professional and supportive team atmosphere</p>
                        </div>
                        <div className="benefit-card">
                            <div className="benefit-icon">🚀</div>
                            <h3>Real-World Projects</h3>
                            <p>Exposure to enterprise and startup projects with real impact</p>
                        </div>
                        <div className="benefit-card">
                            <div className="benefit-icon">📚</div>
                            <h3>Continuous Learning</h3>
                            <p>Opportunities for skill development and certifications</p>
                        </div>
                        <div className="benefit-card">
                            <div className="benefit-icon">📈</div>
                            <h3>Growth Culture</h3>
                            <p>Transparent processes and clear career progression paths</p>
                        </div>
                        <div className="benefit-card">
                            <div className="benefit-icon">👥</div>
                            <h3>Supportive Leadership</h3>
                            <p>Guidance from experienced mentors and industry experts</p>
                        </div>
                        <div className="benefit-card">
                            <div className="benefit-icon">⚖️</div>
                            <h3>Work-Life Balance</h3>
                            <p>Flexible working hours and remote work options</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Job Openings Section */}
            <section className="jobs-section">
                <div className="container">
                    <h2>Current Openings</h2>
                    <p className="section-subtitle">Explore opportunities to join our growing team</p>

                    <div className="jobs-grid">
                        {jobOpenings.map((job) => (
                            <div key={job.id} className="job-card">
                                <div className="job-header">
                                    <h3>{job.title}</h3>
                                    <span className="department-badge">{job.department}</span>
                                </div>
                                <div className="job-details">
                                    <div className="detail-item">
                                        <span className="detail-label">Experience:</span>
                                        <span className="detail-value">{job.experience}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-label">Location:</span>
                                        <span className="detail-value">{job.location}</span>
                                    </div>
                                    <p className="job-description">{job.description}</p>
                                </div>
                                <button
                                    className="apply-btn"
                                    onClick={() => window.location.href = `mailto:futurixtechnologies9@gmail.com?subject=Application for ${job.title} Position`}
                                >
                                    Apply Now
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Application Section */}
            <section className="application-section">
                <div className="container">
                    <h2>How to Apply</h2>

                    <div className="application-process">
                        <div className="process-step">
                            <div className="step-number">1</div>
                            <h3>Prepare Your Application</h3>
                            <p>Include the following in your application:</p>
                            <ul>
                                <li>Updated Resume / CV</li>
                                <li>Position Applied For</li>
                                <li>Total Years of Experience</li>
                                <li>Relevant Skills & Certifications</li>
                                <li>Current Location</li>
                                <li>Contact Details</li>
                            </ul>
                        </div>

                        <div className="process-step">
                            <div className="step-number">2</div>
                            <h3>Submit Your Application</h3>
                            <p>Email your complete application to:</p>
                            <div className="email-contact ">
                                <a href="mailto:futurixtechnologies9@gmail.com" className="email-link">
                                    <span className="email-icon">📧</span>
                                    <span>futurixtechnologies9@gmail.com</span>
                                </a>
                            </div>
                        </div>

                        <div className="process-step">
                            <div className="step-number">3</div>
                            <h3>Next Steps</h3>
                            <p>Our recruitment team will review your application, and shortlisted candidates will be contacted for further discussion.</p>
                            <p className="note">
                                <strong>Note:</strong> Please allow 5-7 business days for us to review your application.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="contact-cta">
                <div className="container">
                    <h2>Have Questions?</h2>
                    <p>Reach out to our HR team for any queries about positions or the application process.</p>
                    <div className="cta-buttons-careers">
                        <a href="mailto:futurixtechnologies9@gmail.com" className="cta-btn primary">
                            Email HR Team
                        </a>
                        <button
                            className="cta-btn secondary"
                            onClick={() => window.history.back()}
                        >
                            Back to Home
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CareersPage;