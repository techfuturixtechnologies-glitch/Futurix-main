// src/sections/App.jsx
import React from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import About from './sections/About';
import Services from './sections/Services';
import Home from './sections/Home';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Home />
        <About />
        <Services />
        {/* Other sections will be added here */}
      </main>
      <Footer />
    </div>
  );
}

export default App;