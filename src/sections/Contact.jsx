import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const ContactForm = () => {
    const formRef = useRef(null);
    const [formData, setFormData] = useState({
        user_name: "",
        user_email: "",
        user_phone: "",
        subject: "",
        service: "",
        message: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState({
        success: false,
        message: "",
    });

    // Service options
    const serviceOptions = [
        {
            value: "it_infrastructure",
            label: "IT Infrastructure Solutions",
            description: "Design, deployment, and management of resilient IT infrastructure"
        },
        {
            value: "network_cybersecurity",
            label: "Network & Cybersecurity Solutions",
            description: "Comprehensive networking and security services"
        },
        {
            value: "cloud_email",
            label: "Cloud & Business Email Solutions",
            description: "Secure cloud services and professional business email"
        },
        {
            value: "app_development",
            label: "Customized Application Development",
            description: "Development of tailor-made web and business applications"
        },
        {
            value: "it_support",
            label: "IT Support & Managed Services (AMC)",
            description: "Proactive IT support, maintenance, and managed services"
        },
        {
            value: "other",
            label: "Other Service/General Inquiry",
            description: "Other services or general questions"
        }
    ];

    // EmailJS configuration - You'll need to create 2 templates in EmailJS
    const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_default";
    const EMAILJS_TEMPLATE_TO_ADMIN = import.meta.env.VITE_EMAILJS_TEMPLATE_TO_ADMIN || "template_to_admin";
    const EMAILJS_TEMPLATE_TO_USER = import.meta.env.VITE_EMAILJS_TEMPLATE_TO_USER || "template_to_user";
    const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "public_key_default";

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus({ success: false, message: "" });

        // Validate required fields
        if (!formData.user_name.trim() || !formData.user_email.trim() || !formData.message.trim()) {
            setSubmitStatus({
                success: false,
                message: "Please fill in all required fields (Name, Email, and Message)",
            });
            setIsSubmitting(false);
            return;
        }

        try {
            // Send email to admin (you)
            const adminResult = await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_TO_ADMIN,
                {
                    user_name: formData.user_name,
                    user_email: formData.user_email,
                    user_phone: formData.user_phone || "Not provided",
                    subject: formData.subject || "New Contact Form Inquiry",
                    service: formData.service ? serviceOptions.find(opt => opt.value === formData.service)?.label : "Not specified",
                    message: formData.message,
                    to_email: "kutubmerchant598@gmail.com", // Your email
                    to_name: "Futurix Technologies Team",
                    date: new Date().toLocaleDateString(),
                    time: new Date().toLocaleTimeString(),
                    service_description: formData.service ? serviceOptions.find(opt => opt.value === formData.service)?.description : ""
                },
                EMAILJS_PUBLIC_KEY
            );

            // Send thank you email to user
            const userResult = await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_TO_USER,
                {
                    user_name: formData.user_name,
                    user_email: formData.user_email,
                    subject: formData.subject || "Thank you for contacting Futurix technologies",
                    service: formData.service ? serviceOptions.find(opt => opt.value === formData.service)?.label : "General Inquiry",
                    message: formData.message,
                    from_email: "futurixtechnologies9@gmail.com",
                    from_name: "Futurix Technologies",
                    date: new Date().toLocaleDateString(),
                    reply_to: formData.user_email,
                    thank_you_note: `Thank you for your interest in our ${formData.service ? serviceOptions.find(opt => opt.value === formData.service)?.label : "services"}. We'll review your inquiry and get back to you within 24 hours.`
                },
                EMAILJS_PUBLIC_KEY
            );

            console.log("Admin Email Result:", adminResult);
            console.log("User Email Result:", userResult);

            if (adminResult.status === 200 && userResult.status === 200) {
                setSubmitStatus({
                    success: true,
                    message: "Thank you! Your message has been sent successfully. We've also sent a confirmation email to your inbox.",
                });

                // Reset form
                setFormData({
                    user_name: "",
                    user_email: "",
                    user_phone: "",
                    subject: "",
                    service: "",
                    message: "",
                });
            }
        } catch (error) {
            console.error("EmailJS error details:", error);

            // Provide more specific error messages
            let errorMessage = "Sorry, something went wrong. Please try again later.";

            if (error.text) {
                errorMessage = error.text;
            } else if (error.message) {
                errorMessage = error.message;
            } else if (EMAILJS_SERVICE_ID === "service_default") {
                errorMessage = "Email service not configured. Please set up EmailJS credentials.";
            }

            setSubmitStatus({
                success: false,
                message: errorMessage,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="contact-section" id="contact">
            <div className="contact-container">
                <div className="contact-header">
                    <h2 className="section-title">Get In Touch</h2>
                    <p className="section-subtitle" style={{ color: "white" }}>
                        Have a project in mind? Let's discuss how we can bring your ideas to life.
                    </p>
                </div>

                <div className="contact-content">
                    {/* Contact Information */}
                    <div className="contact-info">
                        <div className="info-card">
                            <div className="info-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                                    <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
                                </svg>
                            </div>
                            <div className="info-text">
                                <h3>Email Us</h3>
                                <p>futurixtechnologies9@gmail.com</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="info-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                    <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="info-text">
                                <h3>Call Us</h3>
                                <p>02246073366 | +91 9167824563</p>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="info-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                    <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="info-text">
                                <h3>Visit Us</h3>
                                FUTURIX TECHNOLOGIES<br />
                                Office No. 1103/1104, One Platinum
                                Plot No. 8, Sector 15
                                CBD Belapur, Navi Mumbai – 400614<br />
                                Maharashtra, India
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-wrapper">
                        {submitStatus.message && (
                            <div className={`status-alert ${submitStatus.success ? "success" : "error"}`}>
                                {submitStatus.message}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-grid">
                                <div className="form-group">
                                    <label htmlFor="user_name">
                                        Full Name <span className="required">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="user_name"
                                        name="user_name"
                                        value={formData.user_name}
                                        onChange={handleInputChange}
                                        placeholder="Your name"
                                        required
                                        disabled={isSubmitting}
                                        className="form-input"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="user_email">
                                        Email Address <span className="required">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        id="user_email"
                                        name="user_email"
                                        value={formData.user_email}
                                        onChange={handleInputChange}
                                        placeholder="your.email@example.com"
                                        required
                                        disabled={isSubmitting}
                                        className="form-input"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="user_phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="user_phone"
                                        name="user_phone"
                                        value={formData.user_phone}
                                        onChange={handleInputChange}
                                        placeholder="+91 999-271-2152"
                                        disabled={isSubmitting}
                                        className="form-input"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="subject">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleInputChange}
                                        placeholder="Project inquiry"
                                        disabled={isSubmitting}
                                        className="form-input"
                                    />
                                </div>

                                <div className="form-group full-width">
                                    <label htmlFor="service">
                                        Service Interested In <span className="required">*</span>
                                    </label>
                                    <select
                                        id="service"
                                        name="service"
                                        value={formData.service}
                                        onChange={handleInputChange}
                                        required
                                        disabled={isSubmitting}
                                        className="form-select"
                                    >
                                        <option value="">Select a service</option>
                                        {serviceOptions.map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                    {formData.service && (
                                        <div className="service-description">
                                            <small>
                                                {serviceOptions.find(opt => opt.value === formData.service)?.description}
                                            </small>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">
                                    Your Message <span className="required">*</span>
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    placeholder="Tell us about your project requirements..."
                                    rows={6}
                                    required
                                    disabled={isSubmitting}
                                    className="form-textarea"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="submit-button"
                            >
                                {isSubmitting ? (
                                    <>
                                        <span className="spinner"></span>
                                        Sending...
                                    </>
                                ) : (
                                    "Send Message"
                                )}
                            </button>

                            <p className="form-note">
                                We'll send a confirmation email to your inbox and respond within 24 hours.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;