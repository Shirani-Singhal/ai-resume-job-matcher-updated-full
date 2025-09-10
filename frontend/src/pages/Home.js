// src/pages/Home.js
import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import JobDomains from '../components/JobDomains';
import Footer from '../components/Footer'; // Assuming you add a Footer component
const Home = () => {
    return (
        <div>
            <Navbar />
            <Hero />
            <JobDomains />
            {/* Add demo component, features component, etc. */}
            <Footer />
        </div>
    );
};

export default Home;
