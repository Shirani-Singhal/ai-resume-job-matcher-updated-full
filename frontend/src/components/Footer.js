import React, { useState } from 'react';
import { FaTwitter, FaLinkedin, FaGithub, FaProductHunt, FaHeart, FaArrowUp, FaEnvelope, FaRocket } from 'react-icons/fa';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    // Scroll to top function
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Handle subscription
    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email) {
            // Here you would typically send the email to your backend
            console.log('Subscribed with email:', email);
            setSubscribed(true);
            setEmail('');
            
            // Reset subscription status after 3 seconds
            setTimeout(() => {
                setSubscribed(false);
            }, 3000);
        }
    };

    // Check scroll position to show/hide back to top button
    if (typeof window !== 'undefined') {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        });
    }

    return (
        <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 relative">
            {/* Back to top button */}
            <button
                onClick={scrollToTop}
                className={`fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 z-50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
                aria-label="Back to top"
            >
                <FaArrowUp />
            </button>

            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-xl font-bold mb-4 flex items-center">
                            <span className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center mr-2">
                                <span className="text-white font-bold text-sm">RA</span>
                            </span>
                            ResumeAI Pro
                        </h3>
                        <p className="text-gray-400 mb-4">
                            Advanced AI-powered resume analysis for job seekers across all domains.
                        </p>
                        <div className="flex items-center text-sm text-gray-400">
                            <span>Made with</span>
                            <FaHeart className="text-red-500 mx-1" />
                            <span>by our team</span>
                        </div>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 relative inline-block">
                            Product
                            <span className="absolute bottom-0 left-0 w-10 h-0.5 bg-blue-500"></span>
                        </h3>
                        <ul className="space-y-3">
                            {['Features', 'Pricing', 'API', 'Demo'].map((item) => (
                                <li key={item}>
                                    <a 
                                        href="#" 
                                        className="text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center group"
                                    >
                                        <span className="w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 mr-2 transition-opacity"></span>
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 relative inline-block">
                            Company
                            <span className="absolute bottom-0 left-0 w-10 h-0.5 bg-blue-500"></span>
                        </h3>
                        <ul className="space-y-3">
                            {['About', 'Blog', 'Careers', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a 
                                        href="#" 
                                        className="text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center group"
                                    >
                                        <span className="w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 mr-2 transition-opacity"></span>
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter & Social */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 relative inline-block">
                            Connect With Us
                            <span className="absolute bottom-0 left-0 w-10 h-0.5 bg-blue-500"></span>
                        </h3>
                        <p className="text-gray-400 mb-4">
                            Subscribe to our newsletter for product updates and career tips
                        </p>
                        
                        {subscribed ? (
                            <div className="bg-green-900/30 text-green-400 p-3 rounded-lg mb-4 flex items-center">
                                <FaRocket className="mr-2" />
                                Thanks for subscribing! Check your email.
                            </div>
                        ) : (
                            <form onSubmit={handleSubscribe} className="mb-6">
                                <div className="flex">
                                    <input 
                                        type="email" 
                                        placeholder="Your email" 
                                        className="bg-gray-700 text-white px-4 py-3 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" 
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                    <button 
                                        type="submit"
                                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-4 py-3 rounded-r-lg transition-all duration-300 flex items-center"
                                    >
                                        <FaEnvelope className="mr-1" />
                                        Subscribe
                                    </button>
                                </div>
                            </form>
                        )}
                        
                        <div className="flex space-x-4">
                            {[
                                { icon: <FaTwitter />, label: 'Twitter' },
                                { icon: <FaLinkedin />, label: 'LinkedIn' },
                                { icon: <FaGithub />, label: 'GitHub' },
                                { icon: <FaProductHunt />, label: 'Product Hunt' }
                            ].map((social, index) => (
                                <a 
                                    key={index}
                                    href="#" 
                                    className="bg-gray-700 hover:bg-gray-600 p-3 rounded-full transition-all duration-300 transform hover:-translate-y-1 group"
                                    aria-label={social.label}
                                >
                                    <span className="text-gray-300 group-hover:text-white">
                                        {social.icon}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
                
                {/* Bottom section */}
                <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-400 mb-4 md:mb-0">
                        &copy; 2023 ResumeAI Pro. All rights reserved.
                    </p>
                    <div className="flex space-x-6 text-sm">
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;