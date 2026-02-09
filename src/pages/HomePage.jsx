
import React from 'react';
// import './index.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Home from '../sections/Home';
import About from '../sections/About';
import Services from '../sections/Services';
import Teams from '../sections/Teams';
import ContactForm from '../sections/Contact';


const HomePage = () => {
    return (
        <div className="app">

            <main>
                <Home />
                <About />
                <Services />
                <Teams />
                <ContactForm />

            </main>
        </div>
    );
};

export default HomePage;