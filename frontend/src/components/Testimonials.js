import React, { useState, useEffect } from 'react';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight, FaPlay, FaPause } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials = () => {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [isVisible, setIsVisible] = useState(false);

    const testimonials = [
        {
            id: 1,
            name: 'John Doe',
            role: 'Data Scientist',
            company: 'TechCorp',
            comment: 'The resume analysis helped me secure an internship at a top firm! The AI feedback was incredibly accurate and helped me highlight the right skills.',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&q=80',
            course: 'Data Science',
            improvement: '87% resume improvement'
        },
        {
            id: 2,
            name: 'Jane Smith',
            role: 'Product Manager',
            company: 'InnovateCo',
            comment: 'I got accepted into my dream MBA program thanks to this tool! The personalized suggestions made my resume stand out from hundreds of applicants.',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&q=80',
            course: 'Business Administration',
            improvement: '92% resume improvement'
        },
        {
            id: 3,
            name: 'Alex Johnson',
            role: 'Software Engineer',
            company: 'DevSolutions',
            comment: 'The feedback provided was incredibly detailed and helpful! I received multiple interview offers within a week of optimizing my resume.',
            rating: 4,
            image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&q=80',
            course: 'Computer Science',
            improvement: '78% resume improvement'
        },
        {
            id: 4,
            name: 'Emily Davis',
            role: 'Marketing Director',
            company: 'BrandWorks',
            comment: 'This tool made my resume stand out and I got multiple interview offers! The domain-specific suggestions were exactly what I needed.',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&q=80',
            course: 'Marketing',
            improvement: '85% resume improvement'
        },
        {
            id: 5,
            name: 'Michael Chen',
            role: 'AI Researcher',
            company: 'FutureTech',
            comment: 'The AI analysis caught issues I had completely missed. After implementing the suggestions, my resume got 3x more responses from employers.',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&q=80',
            course: 'Artificial Intelligence',
            improvement: '95% resume improvement'
        }
    ];

    // Auto-play functionality
    useEffect(() => {
        let interval;
        if (isAutoPlaying) {
            interval = setInterval(() => {
                setCurrentTestimonial(prev => (prev < testimonials.length - 1 ? prev + 1 : 0));
            }, 5000);
        }
        return () => clearInterval(interval);
    }, [isAutoPlaying, testimonials.length]);

    // Intersection Observer for animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        const section = document.getElementById('testimonials');
        if (section) {
            observer.observe(section);
        }

        return () => {
            if (section) {
                observer.unobserve(section);
            }
        };
    }, []);

    const nextTestimonial = () => {
        setCurrentTestimonial(prev => (prev < testimonials.length - 1 ? prev + 1 : 0));
    };

    const prevTestimonial = () => {
        setCurrentTestimonial(prev => (prev > 0 ? prev - 1 : testimonials.length - 1));
    };

    const toggleAutoPlay = () => {
        setIsAutoPlaying(!isAutoPlaying);
    };

    const goToTestimonial = (index) => {
        setCurrentTestimonial(index);
    };

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, index) => (
            <FaStar 
                key={index} 
                className={index < rating ? "text-amber-400" : "text-gray-300"} 
            />
        ));
    };

    return (
        <section id="testimonials" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
            <div className="container mx-auto px-4">
                <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-4xl font-bold text-slate-800 mb-4">What Our Users Are Saying</h2>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        Discover how our AI-powered resume analysis has helped professionals land their dream jobs and advance their careers.
                    </p>
                </div>

                <div className="max-w-5xl mx-auto">
                    {/* Testimonial Carousel */}
                    <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12 overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                        
                        <div className="flex flex-col md:flex-row items-center">
                            {/* Testimonial Image */}
                            <div className="w-full md:w-1/3 mb-8 md:mb-0 md:pr-8">
                                <div className="relative">
                                    <motion.div
                                        key={testimonials[currentTestimonial].id}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.5 }}
                                        className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg"
                                    >
                                        <img 
                                            src={testimonials[currentTestimonial].image} 
                                            alt={testimonials[currentTestimonial].name}
                                            className="w-full h-full object-cover"
                                        />
                                    </motion.div>
                                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium whitespace-nowrap">
                                        {testimonials[currentTestimonial].improvement}
                                    </div>
                                </div>
                            </div>

                            {/* Testimonial Content */}
                            <div className="w-full md:w-2/3">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={testimonials[currentTestimonial].id}
                                        initial={{ opacity: 0, x: 50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -50 }}
                                        transition={{ duration: 0.5 }}
                                        className="relative"
                                    >
                                        <FaQuoteLeft className="text-blue-200 text-4xl mb-4" />
                                        <p className="text-lg text-slate-700 italic mb-6">
                                            "{testimonials[currentTestimonial].comment}"
                                        </p>
                                        
                                        <div className="flex mb-4">
                                            {renderStars(testimonials[currentTestimonial].rating)}
                                        </div>
                                        
                                        <div>
                                            <h4 className="text-xl font-bold text-slate-800">
                                                {testimonials[currentTestimonial].name}
                                            </h4>
                                            <p className="text-slate-600">
                                                {testimonials[currentTestimonial].role} • {testimonials[currentTestimonial].company}
                                            </p>
                                            <p className="text-blue-600 font-medium">
                                                {testimonials[currentTestimonial].course}
                                            </p>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Navigation Controls */}
                        <div className="flex justify-between items-center mt-8">
                            <div className="flex items-center">
                                <button 
                                    onClick={toggleAutoPlay}
                                    className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors mr-2"
                                    title={isAutoPlaying ? "Pause auto-play" : "Start auto-play"}
                                >
                                    {isAutoPlaying ? <FaPause /> : <FaPlay />}
                                </button>
                                <span className="text-sm text-slate-500">
                                    {currentTestimonial + 1} / {testimonials.length}
                                </span>
                            </div>
                            
                            <div className="flex space-x-2">
                                <button 
                                    onClick={prevTestimonial}
                                    className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
                                    aria-label="Previous testimonial"
                                >
                                    <FaChevronLeft />
                                </button>
                                <button 
                                    onClick={nextTestimonial}
                                    className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
                                    aria-label="Next testimonial"
                                >
                                    <FaChevronRight />
                                </button>
                            </div>
                        </div>

                        {/* Dots Indicator */}
                        <div className="flex justify-center mt-6">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToTestimonial(index)}
                                    className={`w-3 h-3 rounded-full mx-1 transition-all ${
                                        currentTestimonial === index 
                                            ? 'bg-blue-600 scale-125' 
                                            : 'bg-slate-300 hover:bg-slate-400'
                                    }`}
                                    aria-label={`Go to testimonial ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Stats Section */}
                    <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <div className="bg-white p-6 rounded-xl shadow-md text-center">
                            <div className="text-3xl font-bold text-blue-600 mb-2">95%</div>
                            <div className="text-sm text-slate-600">User Satisfaction</div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md text-center">
                            <div className="text-3xl font-bold text-blue-600 mb-2">2.5x</div>
                            <div className="text-sm text-slate-600">More Interviews</div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md text-center">
                            <div className="text-3xl font-bold text-blue-600 mb-2">5,000+</div>
                            <div className="text-sm text-slate-600">Resumes Analyzed</div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md text-center">
                            <div className="text-3xl font-bold text-blue-600 mb-2">87%</div>
                            <div className="text-sm text-slate-600">Success Rate</div>
                        </div>
                    </div>

                    {/* CTA Section */}
                    <div className={`text-center mt-16 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <h3 className="text-2xl font-semibold text-slate-800 mb-6">Ready to transform your resume?</h3>
                        <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                            Get Started Now
                        </button>
                        <p className="text-slate-500 mt-4 text-sm">Join thousands of successful professionals today</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;