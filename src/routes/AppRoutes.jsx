// src/routes/AppRoutes.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from '../../src/pages/HomePage';
import CareersPage from '../../src/pages/CareersPage';  

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/careers" element={<CareersPage />} />

        </Routes>
    );
};

export default AppRoutes;