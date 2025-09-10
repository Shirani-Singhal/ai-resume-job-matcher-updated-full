import React, { useState, useEffect, useRef } from 'react';
import { FaPlay, FaChartLine, FaUserTie, FaRocket, FaArrowDown } from 'react-icons/fa';

const Hero = () => {
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
    const [stats, setStats] = useState([
        { value: 0, target: 95, label: 'Resume Improvement' },
        { value: 0, target: 87, label: 'Interview Calls' },
        { value: 0, target: 5000, label: 'Users Helped' }
    ]);
    const heroRef = useRef(null);

    const roles = ["MBA Programs", "Data Engineering", "AI/ML Roles", "Software Development", "Product Management"];

    // Animate role text
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [roles.length]);

    // Animate stats counters
    useEffect(() => {
        const duration = 2000; // Animation duration in ms
        const frameDuration = 1000 / 60; // 60fps
        const totalFrames = Math.round(duration / frameDuration);
        
        let frame = 0;
        
        const counter = setInterval(() => {
            frame++;
            
            const progress = frame / totalFrames;
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            
            setStats(prevStats => 
                prevStats.map(stat => ({
                    ...stat,
                    value: Math.round(stat.target * easeOutQuart)
                }))
            );
            
            if (frame === totalFrames) clearInterval(counter);
        }, frameDuration);
        
        return () => clearInterval(counter);
    }, []);

    const scrollToFeatures = () => {
        const featuresSection = document.getElementById('features');
        if (featuresSection) {
            featuresSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const openVideoModal = () => {
        setIsVideoModalOpen(true);
    };

    const closeVideoModal = () => {
        setIsVideoModalOpen(false);
    };

    return (
        <>
            <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-20 overflow-hidden" ref={heroRef}>
                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-700/20 to-purple-700/20"></div>
                    <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/5 rounded-full filter blur-3xl animate-pulse-slow"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse-slower"></div>
                </div>

                <div className="container mx-auto px-4 text-center relative z-10">
                    {/* Badge */}
                    <div className="inline-flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20 animate-fade-in">
                        <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                        <span className="text-sm font-medium">Trusted by professionals at Google, Amazon, and Microsoft</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-fade-in-up">
                        AI-Powered Resume Analysis
                    </h1>
                    
                    <div className="h-12 md:h-16 mb-4 overflow-hidden">
                        <h2 className="text-2xl md:text-3xl font-semibold transition-all duration-500 transform translate-y-0 opacity-100">
                            Optimize Your Resume for{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500 font-bold typewriter-text">
                                {roles[currentRoleIndex]}
                            </span>
                        </h2>
                    </div>
                    
                    <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-100">
                        Get personalized, AI-driven feedback to transform your resume and land interviews at top companies.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12 animate-fade-in-up delay-200">
                        <button className="bg-white text-blue-600 px-8 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105 hover:shadow-2xl flex items-center justify-center shadow-lg">
                            <FaRocket className="mr-2" />
                            Analyze Your Resume Now
                        </button>
                        <button 
                            onClick={openVideoModal}
                            className="bg-transparent border-white border-2 px-8 py-4 rounded-xl text-lg font-semibold transition-all hover:bg-white/10 flex items-center justify-center group"
                        >
                            <FaPlay className="mr-2 group-hover:scale-110 transition-transform" />
                            Watch Demo
                        </button>
                    </div>
                    
                    {/* Stats section */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-fade-in-up delay-300">
                        {stats.map((stat, index) => (
                            <div key={index} className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
                                <div className="text-4xl font-bold text-amber-300 mb-2">
                                    {stat.value}{index < 2 ? '%' : '+'}
                                </div>
                                <div className="text-sm font-medium opacity-80">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                    
                    {/* Scroll indicator */}
                    <div className="mt-16 animate-bounce">
                        <button 
                            onClick={scrollToFeatures}
                            className="flex flex-col items-center text-white/70 hover:text-white transition-colors"
                            aria-label="Scroll to features"
                        >
                            <span className="text-sm mb-2">See how it works</span>
                            <FaArrowDown className="text-xl" />
                        </button>
                    </div>
                </div>
            </section>
            
            {/* Video Modal */}
            {isVideoModalOpen && (
                <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={closeVideoModal}>
                    <div className="relative w-full max-w-4xl bg-black rounded-xl overflow-hidden" onClick={e => e.stopPropagation()}>
                        <button 
                            className="absolute top-4 right-4 z-10 text-white bg-black/50 rounded-full p-2 hover:bg-black/80 transition-colors"
                            onClick={closeVideoModal}
                            aria-label="Close video"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <div className="aspect-video bg-gray-800 flex items-center justify-center">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4 mx-auto">
                                    <FaPlay className="text-white text-2xl ml-1" />
                                </div>
                                <p className="text-white font-medium">Demo video coming soon</p>
                                <p className="text-white/70 mt-2">We're preparing an amazing demo for you</p>
                            </div>
                            {/* In a real implementation, you would embed a video here */}
                            {/* <iframe 
                                className="w-full h-full" 
                                src="https://www.youtube.com/embed/your-video-id" 
                                title="Demo video" 
                                frameBorder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowFullScreen
                            ></iframe> */}
                        </div>
                    </div>
                </div>
            )}

            {/* Add custom animations to CSS */}
            <style jsx>{`
                @keyframes pulse-slow {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 0.8; }
                }
                @keyframes pulse-slower {
                    0%, 100% { opacity: 0.3; }
                    50% { opacity: 0.6; }
                }
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes fade-in-up {
                    from { 
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to { 
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-pulse-slow {
                    animation: pulse-slow 6s infinite;
                }
                .animate-pulse-slower {
                    animation: pulse-slower 8s infinite;
                }
                .animate-fade-in {
                    animation: fade-in 1s ease-out;
                }
                .animate-fade-in-up {
                    animation: fade-in-up 1s ease-out;
                }
                .animate-fade-in-up.delay-100 {
                    animation-delay: 0.1s;
                }
                .animate-fade-in-up.delay-200 {
                    animation-delay: 0.2s;
                }
                .animate-fade-in-up.delay-300 {
                    animation-delay: 0.3s;
                }
                .typewriter-text {
                    position: relative;
                    display: inline-block;
                }
                .typewriter-text::after {
                    content: '';
                    position: absolute;
                    right: -8px;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 2px;
                    height: 1.2em;
                    background-color: currentColor;
                    animation: blink-caret 1s step-end infinite;
                }
                @keyframes blink-caret {
                    from, to { opacity: 0; }
                    50% { opacity: 1; }
                }
            `}</style>
        </>
    );
};

export default Hero;