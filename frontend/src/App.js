import React from 'react';
import './styles/styles.css'; // Import styles
import Header from './components/Header';
import Hero from './components/Hero';
import JobDomains from './components/JobDomains';
import ResumeAnalysis from './components/ResumeAnalysis';
import Features from './components/Features';
import TechnologyStack from './components/TechnologyStack';
import Footer from './components/Footer';
import Testimonials from './components/Testimonials'; 
import Steps from './components/Steps';
import EducationalResources from './components/EducationalResources';
//import FadeComponent from './components/FadeComponent';
//import SpringComponent from './components/SpringComponent';
//import MotionComponent from './components/MotionComponent';
//import TransitionComponent from './components/TransitionComponent';

const App = () => {
    return (
        <div>
            <Header />
            <Hero />  
            <JobDomains />
            <ResumeAnalysis />
            <Steps />
            <EducationalResources /> 
            <Features />
            <Testimonials />
            <TechnologyStack />
            <Footer />
        </div>
    );
};

export default App;
