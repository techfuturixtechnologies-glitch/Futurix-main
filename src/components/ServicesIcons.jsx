import React from "react";

const IconWrapper = ({ children, size = 26 }) => (
    <svg
        width={size * 4}
        height={size * 4}
        viewBox="0 0 120 120"
        xmlns="http://www.w3.org/2000/svg"
    >
        {children}
    </svg>
);

// 1. Application Development
export const CodeIcon = () => (
    <IconWrapper>
        <rect x="5" y="5" width="110" height="110" rx="24" fill="#F4911E" />
        <path
            d="M42 42L28 60L42 78 M78 42L92 60L78 78 M65 38L55 82"
            stroke="white"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </IconWrapper>
);

// 2. Managed IT Services
export const SupportIcon = () => (
    <IconWrapper viewBox="0 0 120 120">
        {/* Background Navy Box */}
        <rect x="5" y="5" width="110" height="110" rx="24" fill="#020061" />

        {/* Scaling the inner icon to 0.7 (70%) and 
            translating it to center it within the 110x110 box.
        */}
        <g transform="translate(18, 18) scale(0.7)">
            {/* Person/Desk Elements - White */}
            <path
                fill="#ffffff"
                fillRule="evenodd"
                d="M0,122.88c1.44-18.54-2.21-17.79,13.32-23.6a120.09,120.09,0,0,0,21.82-11l13.27,34.63ZM41.22,72.75A47.21,47.21,0,0,1,37.32,65c-8.39-4.72-9.73-25.71-4.56-24.12,0-.79-.14-3-.14-4.52,0-34.07,54.74-34.09,54.74,0,0,1.56-.16,3.73-.14,4.52C92.39,39.26,91,60.25,82.66,65c-2.13,5.9-5.93,9.86-5.62,12.45C77,86.31,67.27,89.53,60,89.61c-.66,0-1.33,0-2-.1a17.8,17.8,0,0,0,4.52-1.9h0c3.11-1.9,5.21-4.71,5.21-8.08s-2.09-6.2-5.2-8.09h0a18.68,18.68,0,0,0-9.4-2.57,19.54,19.54,0,0,0-7.51,1.35,12.78,12.78,0,0,0-4,2.58l-.37,0ZM85.44,86.67a88.34,88.34,0,0,0,20.11,10c14.5,4.82,14.5,5.5,14.36,26.17H71.69L85.44,86.67ZM63.63,104.44h1.86a3,3,0,0,0,3-3v-5a3,3,0,0,0-3-3h-11a3.05,3.05,0,0,0-3,3v5a3.06,3.06,0,0,0,3,3h1.89L52.7,122.88H67.11l-3.48-18.44Z"
            />
            {/* Headset Elements - Light Blue */}
            <path
                fill="#4A90E2"
                fillRule="evenodd"
                d="M99.47,31.61H99.1C95.67,17.08,86.85,7,76.34,2.83A44.05,44.05,0,0,0,57,.15a46.75,46.75,0,0,0-18.44,5.4A34.24,34.24,0,0,0,21.19,31.61H20.5c-3.3,0-6.64,2.71-6.64,6V59.28c0,3.3,3.34,6,6.64,6h1.95C24.58,73.93,33.21,81.85,42,81.85h1.73c1.51,2.22,4.44,3.79,9.32,3.79s10.08-2.75,10.08-6.13S58,73.39,53.09,73.39s-8,1.63-9.41,3.93H42c-7.54,0-15-8-15.53-15.22V32A29.07,29.07,0,0,1,41.17,10.2,41.46,41.46,0,0,1,57.44,5.47,38.8,38.8,0,0,1,74.37,7.79c8.71,3.44,16.07,12,19.23,23.82h-.13V65.28h6c3.31,0,6.64-2.7,6.64-6V37.62c0-3.31-3.34-6-6.64-6Z"
            />
        </g>
    </IconWrapper>
);

// 3. Cybersecurity Solutions
export const SecurityIcon = () => (
    <IconWrapper>
        <rect x="5" y="5" width="110" height="110" rx="24" fill="#E53935" />
        <path d="M60 25L30 36V62C30 78 60 95 60 95C60 95 90 78 90 62V36L60 25Z" stroke="white" strokeWidth="5" fill="none" />
        <rect x="50" y="62" width="20" height="15" rx="2" fill="white" />
        <path d="M55 62V55C55 52 57 50 60 50C63 50 65 52 65 55V62" stroke="white" strokeWidth="4" fill="none" />
    </IconWrapper>
);

// 4. Infrastructure (Servers)
export const InfrastructureIcon = () => (
    <IconWrapper>
        <rect x="5" y="5" width="110" height="110" rx="24" fill="#0097A7" />
        <rect x="25" y="35" width="70" height="18" rx="2" fill="white" />
        <rect x="25" y="58" width="70" height="18" rx="2" fill="white" />
        <path d="M25 85H95M35 92H85" stroke="white" strokeWidth="6" strokeLinecap="round" />
        <circle cx="35" cy="44" r="2.5" fill="#0097A7" />
        <circle cx="45" cy="44" r="2.5" fill="#0097A7" />
        <circle cx="35" cy="67" r="2.5" fill="#0097A7" />
    </IconWrapper>
);

// 5. Network/Systems Hub
export const NetworkIcon = () => (
    <IconWrapper>
        <rect x="5" y="5" width="110" height="110" rx="24" fill="#26A69A" />
        <rect x="35" y="30" width="50" height="18" rx="3" fill="white" />
        <circle cx="45" cy="39" r="2" fill="#26A69A" />
        <path d="M45 48V65 M60 48V65 M75 48V65" stroke="white" strokeWidth="4" />
        <circle cx="45" cy="78" r="8" fill="white" />
        <circle cx="60" cy="78" r="8" fill="white" />
        <circle cx="75" cy="78" r="8" fill="white" />
    </IconWrapper>
);

// 6. Cloud Solutions
export const CloudIcon = () => (
    <IconWrapper>
        <rect x="5" y="5" width="110" height="110" rx="24" fill="#5C6BC0" />
        <path
            d="M35 70C22 70 22 52 38 52C38 35 65 35 72 48C88 48 88 70 72 70"
            stroke="white"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
        />
        <circle cx="60" cy="80" r="16" fill="white" />
        <path d="M60 72V88 M54 78L60 72L66 78" stroke="#5C6BC0" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);



export const PeopleIcon = () => (
    <IconWrapper>
        <rect x="5" y="5" width="110" height="110" rx="24" fill="#0a9d0a" />
        <g transform="translate(25, 35)">
            <circle cx="35" cy="15" r="12" fill="black" />
            <path d="M10,50 Q10,35 35,35 Q60,35 60,50" fill="black" />
            <circle cx="15" cy="22" r="9" fill="#b5b5b5" />
            <circle cx="55" cy="22" r="9" fill="#b5b5b5" />
        </g>
    </IconWrapper>
);

export const ExpertiseIcon = () => (
    <IconWrapper>
        <rect x="5" y="5" width="110" height="110" rx="24" fill="#000000" />
        <g transform="translate(30, 30)">
            <path d="M30,5 L55,20 L55,50 L30,65 L5,50 L5,20 Z" stroke="#4A90E2" strokeWidth="4" fill="none" />
            <path d="M30,15 L45,25 L45,45 L30,55 L15,45 L15,25 Z" fill="white" />
        </g>
    </IconWrapper>
);

export const TrustIcon = () => (
    <IconWrapper>
        <rect x="5" y="5" width="110" height="110" rx="24" fill="#b17900" />
        <g transform="translate(25, 30)">
            <path d="M10,40 Q35,10 60,40" stroke="white" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M15,45 L30,35 L45,45 L60,35" stroke="#4A90E2" strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>
    </IconWrapper>
);

export const CustomizedIcon = () => (
    <IconWrapper>
        <rect x="5" y="5" width="110" height="110" rx="24" fill="#5d0056" />
        <g transform="translate(30, 30)">
            <rect x="5" y="5" width="20" height="20" rx="4" fill="white" />
            <rect x="35" y="5" width="20" height="20" rx="4" fill="#4A90E2" />
            <rect x="5" y="35" width="20" height="20" rx="4" fill="#4A90E2" />
            <rect x="35" y="35" width="20" height="20" rx="4" fill="white" />
        </g>
    </IconWrapper>
);

export const NetworkingIcon = () => (
    <IconWrapper>
        {/* Background */}
        <rect x="5" y="5" width="110" height="110" rx="24" fill="#0F766E" />

        {/* Connection lines */}
        <path
            d="M60 42 L38 70 M60 42 L82 70"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
        />

        {/* Nodes */}
        <circle cx="60" cy="38" r="6" fill="white" />
        <circle cx="38" cy="74" r="6" fill="white" />
        <circle cx="82" cy="74" r="6" fill="white" />

        {/* Base line (network backbone) */}
        <path
            d="M30 88 H90"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
        />
    </IconWrapper>
);