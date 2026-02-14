// src/sections/Teams.jsx
import React from 'react';
import './Teams.css';

const Teams = () => {
  const founders = [
    {
      name: "Mr. Sachin Pandey",
      role: "Founder & Technology Lead",
      image: "/images/team/SachinPandey.jpeg",
      alt: "Sachin Pandey - Founder",
      description: "Mr. Sachin Pandey brings over 18 years of comprehensive experience in the IT industry, with strong expertise across technology, cybersecurity, and education.",
      details: [
        "Holds a B.Sc. in Physics and an MCA",
        "Globally recognized certifications including Certified Ethical Hacker (CEH) and Certified Hacker Forensic Investigator (CHFI)",
        "Served as an IT Faculty at Bombay Teacher Training College",
        "Worked as a Tourist Information Officer with the Ministry of Tourism, Government of India",
        "Strong foundation in cybersecurity, infrastructure, and enterprise IT solutions",
        "Focus on reliability, innovation, and long-term client partnerships"
      ]
    },
    {
      name: "Mr. Kunal Jain",
      role: "Founder & Technology Lead",
      image: "/images/team/KunalJain.jpeg",
      alt: "Kunal Jain - Founder",
      description: "Kunal Jain is a visionary entrepreneur with nearly two decades of experience spanning the retail and technology sectors.",
      details: [
        "Began professional journey in 2006 within the retail industry",
        "Developed strong foundation in operations, vendor management, and customer-centric business practices",
        "Transitioned into technology domain in 2016",
        "Established strategic partnership with Brainframe Technologies",
        "Built strong collaborations with government bodies and key market vendors",
        "Successfully delivering trusted IT and technology solutions across India",
        "Driven by strategic foresight, execution excellence, and deep understanding of business needs"
      ]
    }
  ];

  const teamMembers = [
    {
      name: "Neha Jamadar",
      role: "Business Development Manager",
      image: "/images/team/NehaJamadar.jpeg",
      alt: "Neha Jamadar - Business Development Manager",
      description: "Neha Jamadar is an accomplished Business Development Manager with over 17 years of experience in managing and nurturing corporate client relationships across diverse industries.",
      expertise: [
        "Strong consultative approach to business development",
        "Focus on understanding client requirements and aligning solutions with business objectives",
        "Deep expertise in handling enterprise and corporate accounts",
        "Key role in driving strategic growth initiatives",
        "Ensuring client satisfaction and building long-term partnerships"
      ],
      quote: "By understanding client challenges, we recommend the right-fit solutions that drive growth, efficiency, and measurable business impact."
    },
    {
      name: "Sagar Kalpund",
      role: "IT Manager",
      image: "/images/team/SagarKalpund.jpeg",
      alt: "Sagar Kalpund - IT Manager",
      description: "Sagar Kalpund is an experienced IT Manager with a strong track record of delivering reliable, secure, and high-performance technology services to clients across diverse business environments.",
      expertise: [
        "Client-first approach to IT operations",
        "Proactive issue resolution and consistent service excellence",
        "Expertise in infrastructure management and system optimization",
        "Security implementation and end-to-end service delivery",
        "Operational precision and commitment to quality"
      ],
      quote: "Our focus is on delivering robust, secure, and scalable technology solutions that integrate seamlessly with business operations."
    }
  ];

  // Function to handle image loading errors (for placeholder)


  return (
    <section id="teams" className="teams-section">
      <div className="container">
        {/* Section Header */}
        {/* <div className="section-header">
          <h2>Meet Our Founders & Team</h2>
          <p className="section-subtitle">
            At Futurix Technologies, our success is driven by experienced leadership and a dedicated team
            committed to delivering secure, scalable, and future-ready technology solutions.
          </p>
        </div> */}

        <div className="founders-section">
          {/* Founders Section */}

          <div className="founders-grid">
            <div className="team-intro">
              <h3 className="founders-title" style={{ display: "flex", justifyContent: "center", color: "#000000" }}>Our Founders</h3>
              <p>Guided by deep expertise and a shared vision, the founders of Futurix Technologies bring together decades of experience in technology, cybersecurity, and strategic business innovation.</p>
              <p>their complementary strengths—Sachin’s technical depth and Kunal’s strategic business insight—form the cornerstone of Futurix Technologies, ensuring we build lasting partnerships grounded in reliability, innovation, and excellence.</p>
            </div>
            {founders.map((founder, index) => (
              <div key={index} className="founder-card ">
                <div className="founder-image-container ">
                  <div className="founder-title-container ">
                    <div className='Mcontainer'>
                      <img
                        src={founder.image}
                        alt={founder.alt}
                        className='founder-image'
                      />
                    </div>
                    <div className="founder-badge">Founder</div>
                    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                      <div className='founders-name' >{founder.name}</div>
                      <p className='founders-designation'>{founder.role} – Futurix Technologies</p>
                    </div>
                  </div>
                </div>
                <div className="founder-info">

                  <p className="founder-description">{founder.description}</p>
                  <ul className="founder-details">
                    {founder.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Introduction */}
        <div className="team-intro">
          <h3 className="teams-title">Our Team</h3>
          <p>
            Our team consists of skilled professionals specializing in IT infrastructure, networking,
            cybersecurity, cloud solutions, application development, and managed IT services. Each team
            member is aligned with our customer-first approach, ensuring consistent quality, timely
            execution, and dependable support across all engagements.
          </p>
          <p>
            We work collaboratively to design and deliver technology solutions that align with our
            clients' business objectives and growth strategies.
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="team-members-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-member-card">
              <div className="team-member-header">
                <div className="team-member-image-container">
                  <img
                    src={member.image}
                    alt={member.alt}
                    className="team-member-image"
                  />
                </div>
                <div className="team-member-titles">
                  <h4>{member.name}</h4>
                  <p className="team-member-role">{member.role}</p>
                </div>
              </div>

              <div className="team-member-content">
                <p className="team-member-description">{member.description}</p>

                <div className="team-member-expertise">
                  <h5>Expertise & Responsibilities</h5>
                  <ul>
                    {member.expertise.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                {member.quote && (
                  <div className="team-member-quote">
                    <blockquote>
                      "{member.quote}"
                    </blockquote>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Team Values */}
        <div className="team-values">
          <h3>Our Team Philosophy</h3>
          <div className="values-grid">
            <div className="value-item">
              <div className="value-icon gradient-icon">
                <svg viewBox="0 0 120 120" width="96" height="96">
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#667eea" />
                      <stop offset="100%" stopColor="#764ba2" />
                    </linearGradient>
                  </defs>
                  <rect x="0" y="0" width="120" height="120" rx="20" ry="20" fill="black" />

                  <g transform="translate(10, 10)">
                    <path d="M50,20 A30,30 0 1,1 20,50 A30,30 0 0,1 50,20 Z"
                      fill="url(#grad1)"
                      stroke="white"
                      strokeWidth="2" />
                    <path d="M35,50 Q50,30 65,50"
                      stroke="white"
                      strokeWidth="3"
                      fill="none" />
                    <circle cx="40" cy="55" r="5" fill="white" />
                    <circle cx="60" cy="55" r="5" fill="white" />
                  </g>
                </svg>
              </div>
              <h4>Customer-First Approach</h4>
              <p>Every decision is made with our clients' best interests in mind.</p>
            </div>

            <div className="value-item">
              <div className="value-icon gradient-icon">
                <svg viewBox="0 0 120 120" width="96" height="96">
                  <defs>
                    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                  </defs>
                  <rect x="0" y="0" width="120" height="120" rx="20" ry="20" fill="black" />
                  <g transform="translate(25, 25)">
                    <rect x="0" y="0" width="70" height="70" rx="12"
                      fill="url(#grad2)"
                      stroke="white"
                      strokeWidth="2" />

                    <path d="M15,30 L25,50 L55,20"
                      stroke="white"
                      strokeWidth="5"
                      fill="none"
                      strokeLinecap="round" />
                  </g>
                </svg>
              </div>
              <h4>Expert Collaboration</h4>
              <p>Cross-functional teamwork to deliver comprehensive solutions.</p>
            </div>

            <div className="value-item">
              <div className="value-icon gradient-icon">
                <svg viewBox="0 0 120 120" width="96" height="96">
                  <defs>
                    <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#d97706" />
                    </linearGradient>
                  </defs>
                  <rect x="0" y="0" width="120" height="120" rx="20" ry="20" fill="black" />

                  <g transform="translate(10, 10)">
                    <circle cx="50" cy="50" r="40"
                      fill="url(#grad3)"
                      stroke="white"
                      strokeWidth="2.5" />
                    <path d="M50,15 L50,85 M15,50 L85,50"
                      stroke="white"
                      strokeWidth="4" />
                    <circle cx="50" cy="50" r="15"
                      stroke="white"
                      strokeWidth="4"
                      fill="none" />
                    <path d="M70,40 L80,30"
                      stroke="white"
                      strokeWidth="4" />
                  </g>
                </svg>
              </div>
              <h4>Proactive Support</h4>
              <p>Anticipating needs and resolving issues before they impact operations.</p>
            </div>

            <div className="value-item">
              <div className="value-icon gradient-icon">
                <svg viewBox="0 0 120 120" width="96" height="96">
                  <defs>
                    <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ef4444" />
                      <stop offset="100%" stopColor="#dc2626" />
                    </linearGradient>
                  </defs>
                  <rect x="0" y="0" width="120" height="120" rx="20" ry="20" fill="black" />

                  <g transform="translate(10, 15)">
                    <path d="M50,15 L75,35 L70,70 L30,70 L25,35 Z"
                      fill="url(#grad4)"
                      stroke="white"
                      strokeWidth="2.5" />
                    <path d="M50,40 L50,58"
                      stroke="white"
                      strokeWidth="4" />
                    <path d="M44,49 L56,49"
                      stroke="white"
                      strokeWidth="4" />
                    <circle cx="50" cy="70" r="4" fill="white" />
                  </g>
                </svg>
              </div>
              <h4>Result-Oriented</h4>
              <p>Focusing on measurable outcomes and business impact.</p>
            </div>
          </div>
        </div>
      </div>
    </section >
  );
};

export default Teams;