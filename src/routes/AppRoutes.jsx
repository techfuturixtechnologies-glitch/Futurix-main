// src/routes/AppRoutes.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from '../../src/pages/HomePage';
import CareersPage from '../../src/pages/CareersPage';
// import AboutPage from '../pages/AboutPage';
// import AboutPage from '../../src/pages/AboutPage';
// import ServicesPage from '../../src/pages/ServicesPage';
// import ContactPage from '../../src/pages/ContactPage';
// import NotFoundPage from '../../src/pages/NotFoundPage';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/careers" element={<CareersPage />} />
            {/* <Route path="/about" element={<AboutPage />} /> */}
            {/* <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} /> */}
        </Routes>
    );
};

export default AppRoutes;