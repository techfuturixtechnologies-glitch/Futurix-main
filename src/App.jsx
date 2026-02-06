// src/sections/App.jsx
import React from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './sections/Home';
import About from './sections/About';
import Services from './sections/Services';
import Teams from './sections/Teams';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Home />
        <About />
        <Services />
        <Teams />
        {/* Contact section will be added later */}
      </main>
      <Footer />
    </div>
  );
}

export default App;