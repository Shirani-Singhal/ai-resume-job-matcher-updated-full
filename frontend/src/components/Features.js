import React, { useState, useEffect, useRef } from 'react';
import { FaUpload, FaBrain, FaChartPie, FaUserTie, FaSync, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Features = () => {
    const [activeFeature, setActiveFeature] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const [progress, setProgress] = useState(0);
    const sectionRef = useRef(null);

    const features = [
        {
            icon: <FaUpload className="text-2xl" />,
            title: "Upload Resume",
            description: "Upload your resume in any common format. Our system extracts and analyzes the content with advanced parsing algorithms.",
            details: "Supports PDF, DOCX, and TXT formats. Our OCR technology can even extract text from scanned documents with 99% accuracy.",
            color: "from-blue-500 to-cyan-500",
            bgColor: "bg-blue-50",
            stats: "99% accuracy in text extraction",
            steps: ["Select your file", "AI processes content", "Get instant analysis"]
        },
        {
            icon: <FaBrain className="text-2xl" />,
            title: "AI Analysis",
            description: "Our AI engine processes your resume using NLP and machine learning algorithms to identify strengths and weaknesses.",
            details: "Uses advanced GPT-4 technology to understand context and provide meaningful feedback tailored to your industry and experience level.",
            color: "from-purple-500 to-pink-500",
            bgColor: "bg-purple-50",
            stats: "10+ industry-specific analysis models",
            steps: ["Natural language processing", "Skill gap analysis", "ATS optimization check"]
        },
        {
            icon: <FaChartPie className="text-2xl" />,
            title: "Get Results",
            description: "Receive detailed analysis, compatibility scores, and personalized recommendations to improve your resume.",
            details: "Comprehensive report with actionable insights, ATS optimization tips, and keyword suggestions for your target roles.",
            color: "from-green-500 to-teal-500",
            bgColor: "bg-green-50",
            stats: "94% of users see improvement after implementing suggestions",
            steps: ["Compatibility score", "Personalized suggestions", "Actionable insights"]
        },
        {
            icon: <FaUserTie className="text-2xl" />,
            title: "Role Matching",
            description: "Discover how well your resume matches specific job descriptions and receive tailored improvement suggestions.",
            details: "Compare your skills and experience against job requirements and get a compatibility score for each application.",
            color: "from-amber-500 to-orange-500",
            bgColor: "bg-amber-50",
            stats: "Average 40% increase in application success rate",
            steps: ["Job description analysis", "Skill matching", "Gap identification"]
        }
    ];

    // Intersection Observer for scroll animation
    useEffect(() => {
        const currentRef = sectionRef.current;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);

    // Auto-rotate features
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveFeature((prev) => (prev + 1) % features.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [features.length]);

    // Progress animation
    useEffect(() => {
        if (isVisible) {
            const interval = setInterval(() => {
                setProgress((oldProgress) => {
                    if (oldProgress === 100) {
                        return 0;
                    }
                    return Math.min(oldProgress + 1, 100);
                });
            }, 50);

            return () => {
                clearInterval(interval);
            };
        }
    }, [isVisible]);

    const nextFeature = () => {
        setActiveFeature((prev) => (prev + 1) % features.length);
    };

    const prevFeature = () => {
        setActiveFeature((prev) => (prev - 1 + features.length) % features.length);
    };

    return (
        <section id="features" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50" ref={sectionRef}>
            <div className="container mx-auto px-4">
                <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">How It Works</h2>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        Our AI-powered platform analyzes your resume and provides targeted feedback for your specific career goals.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
                    {/* Feature Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className={`rounded-2xl p-6 transition-all duration-500 cursor-pointer ${feature.bgColor} ${activeFeature === index ? 'ring-2 ring-offset-2 ring-blue-500 transform scale-105 shadow-lg' : 'shadow-md hover:shadow-lg'}`}
                                onClick={() => setActiveFeature(index)}
                                onMouseEnter={() => setActiveFeature(index)}
                            >
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white mb-4`}>
                                    {feature.icon}
                                </div>
                                <h3 className="font-semibold text-lg mb-2 text-slate-800">{feature.title}</h3>
                                <p className="text-slate-600 text-sm">{feature.description}</p>
                                <div className={`mt-4 text-xs font-medium text-slate-500 transition-all duration-300 ${activeFeature === index ? 'opacity-100' : 'opacity-0 h-0'}`}>
                                    {feature.stats}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Feature Details */}
                    <div className="relative">
                        <div className="sticky top-24 bg-white rounded-2xl shadow-xl p-8">
                            <div className="flex justify-between items-center mb-6">
                                <button 
                                    onClick={prevFeature}
                                    className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
                                    aria-label="Previous feature"
                                >
                                    <FaChevronLeft className="text-slate-600" />
                                </button>
                                
                                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${features[activeFeature].color} flex items-center justify-center text-white`}>
                                    {features[activeFeature].icon}
                                </div>
                                
                                <button 
                                    onClick={nextFeature}
                                    className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
                                    aria-label="Next feature"
                                >
                                    <FaChevronRight className="text-slate-600" />
                                </button>
                            </div>
                            
                            <h3 className="text-2xl font-bold text-center text-slate-800 mb-4">
                                {features[activeFeature].title}
                            </h3>
                            <p className="text-slate-600 mb-6 text-center">
                                {features[activeFeature].details}
                            </p>
                            
                            {/* Process Steps */}
                            <div className="mb-6">
                                <h4 className="font-semibold text-slate-800 mb-3">Process Steps:</h4>
                                <ul className="space-y-2">
                                    {features[activeFeature].steps.map((step, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-2 ${index === 0 ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-600'}`}>
                                                {index + 1}
                                            </span>
                                            <span className="text-slate-600">{step}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            
                            <div className="bg-slate-50 rounded-xl p-4 mb-6">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-slate-600">Analysis progress</span>
                                    <span className="text-sm font-bold text-blue-600">{progress}%</span>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-2">
                                    <div 
                                        className="bg-gradient-to-r h-2 rounded-full from-blue-500 to-cyan-500 transition-all duration-300" 
                                        style={{ width: `${progress}%` }}
                                    ></div>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div className="text-center p-4 bg-slate-50 rounded-xl">
                                    <div className="text-2xl font-bold text-slate-800 mb-1">47s</div>
                                    <div className="text-sm text-slate-500">Avg. Analysis</div>
                                </div>
                                <div className="text-center p-4 bg-slate-50 rounded-xl">
                                    <div className="text-2xl font-bold text-slate-800 mb-1">94%</div>
                                    <div className="text-sm text-slate-500">Success Rate</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Interactive Demo CTA */}
                <div className={`mt-20 text-center transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h3 className="text-2xl font-semibold text-slate-800 mb-6">Ready to transform your resume?</h3>
                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center mx-auto">
                        <FaSync className="mr-2" />
                        Analyze Your Resume Now
                    </button>
                    <p className="text-slate-500 mt-4 text-sm">No credit card required. Get started in seconds.</p>
                </div>
            </div>
        </section>
    );
};

export default Features;