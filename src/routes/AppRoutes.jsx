// src/routes/AppRoutes.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from '../../src/pages/HomePage';
import CareersPage from '../../src/pages/CareersPage';  
import AboutPage from '../pages/AboutPage';
import TeamPage from '../pages/TeamsPage';
import ContactPage from '../pages/ContactPage';
import ServicePage from '../pages/ServicesPage';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/services" element={<ServicePage />} />

        </Routes>
    );
};

export default AppRoutes;