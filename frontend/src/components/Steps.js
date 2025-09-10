import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUpload, FaUserTie, FaCogs, FaChartLine, FaCheck, FaArrowRight, FaArrowLeft, FaPlay, FaPause, FaRedo } from 'react-icons/fa';

const Steps = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    
    const steps = [
        { 
            title: 'Upload Your Resume', 
            description: 'Select your resume file in PDF, DOCX, or TXT format. Our system will securely process your document.',
            icon: <FaUpload className="text-xl" />,
            color: 'from-blue-500 to-cyan-500',
            duration: 3
        },
        { 
            title: 'Choose Your Career Path', 
            description: 'Select from various career domains like Data Engineering, AI/ML, MBA programs, or Software Development.',
            icon: <FaUserTie className="text-xl" />,
            color: 'from-purple-500 to-pink-500',
            duration: 4
        },
        { 
            title: 'AI Analysis in Progress', 
            description: 'Our advanced AI analyzes your resume for key skills, experience, and optimization opportunities.',
            icon: <FaCogs className="text-xl" />,
            color: 'from-amber-500 to-orange-500',
            duration: 5
        },
        { 
            title: 'Review Your Feedback', 
            description: 'Receive personalized suggestions to improve your resume and increase your chances of landing interviews.',
            icon: <FaChartLine className="text-xl" />,
            color: 'from-green-500 to-teal-500',
            duration: 4
        },
    ];

    // Auto-play functionality
    useEffect(() => {
        let interval;
        if (isAutoPlaying) {
            interval = setInterval(() => {
                setCurrentStep(prev => (prev < steps.length - 1 ? prev + 1 : 0));
            }, 5000);
        }
        return () => clearInterval(interval);
    }, [isAutoPlaying, steps.length]);

    // Progress bar animation
    useEffect(() => {
        if (isAutoPlaying) {
            const interval = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        return 0;
                    }
                    return prev + (100 / (steps[currentStep].duration * 20));
                });
            }, 50);
            return () => clearInterval(interval);
        }
    }, [isAutoPlaying, currentStep, steps]);

    const nextStep = () => {
        setCurrentStep(prev => (prev < steps.length - 1 ? prev + 1 : 0));
        setProgress(0);
    };

    const prevStep = () => {
        setCurrentStep(prev => (prev > 0 ? prev - 1 : steps.length - 1));
        setProgress(0);
    };

    const toggleAutoPlay = () => {
        setIsAutoPlaying(!isAutoPlaying);
        setProgress(0);
    };

    const resetSteps = () => {
        setCurrentStep(0);
        setIsAutoPlaying(false);
        setProgress(0);
    };

    const goToStep = (index) => {
        setCurrentStep(index);
        setProgress(0);
    };

    return (
        <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-slate-800 mb-4">Interactive Resume Analysis Process</h2>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        Follow these simple steps to optimize your resume and unlock your career potential
                    </p>
                </div>

                {/* Progress bar */}
                <div className="max-w-4xl mx-auto mb-12">
                    <div className="flex items-center justify-between mb-4">
                        <div className="text-sm font-medium text-slate-700">
                            Step {currentStep + 1} of {steps.length}
                        </div>
                        <div className="text-sm font-medium text-slate-700">
                            {Math.round(progress)}% Complete
                        </div>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2.5">
                        <motion.div 
                            className="h-2.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.3 }}
                        />
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row justify-center items-start max-w-6xl mx-auto">
                    {/* Step indicators */}
                    <div className="w-full lg:w-1/4 mb-8 lg:mb-0 lg:mr-8">
                        <div className="bg-white rounded-xl shadow-md p-6">
                            <h3 className="text-lg font-semibold text-slate-800 mb-4">Process Steps</h3>
                            <div className="space-y-4">
                                {steps.map((step, index) => (
                                    <div 
                                        key={index}
                                        className={`flex items-center p-3 rounded-lg cursor-pointer transition-all duration-300 ${
                                            currentStep === index 
                                                ? 'bg-blue-50 border border-blue-200' 
                                                : 'hover:bg-slate-50'
                                        }`}
                                        onClick={() => goToStep(index)}
                                    >
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                            currentStep === index 
                                                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                                                : currentStep > index
                                                    ? 'bg-green-100 text-green-600'
                                                    : 'bg-slate-100 text-slate-600'
                                        }`}>
                                            {currentStep > index ? <FaCheck /> : step.icon}
                                        </div>
                                        <div className="ml-3">
                                            <span className="text-sm font-medium text-slate-800">{step.title}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Main step content */}
                    <div className="w-full lg:w-3/4">
                        <div className="bg-white rounded-xl shadow-md overflow-hidden">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentStep}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -50 }}
                                    transition={{ duration: 0.5 }}
                                    className="p-8"
                                >
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center">
                                            <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${steps[currentStep].color} flex items-center justify-center text-white`}>
                                                {steps[currentStep].icon}
                                            </div>
                                            <div className="ml-4">
                                                <h3 className="text-2xl font-bold text-slate-800">
                                                    {steps[currentStep].title}
                                                </h3>
                                                <div className="text-sm text-slate-500">
                                                    Step {currentStep + 1} of {steps.length}
                                                </div>
                                            </div>
                                        </div>
                                        <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                                            currentStep === 0 
                                                ? 'bg-blue-100 text-blue-800' 
                                                : currentStep === 1
                                                    ? 'bg-purple-100 text-purple-800'
                                                    : currentStep === 2
                                                        ? 'bg-amber-100 text-amber-800'
                                                        : 'bg-green-100 text-green-800'
                                        }`}>
                                            {currentStep === 0 && 'Upload'}
                                            {currentStep === 1 && 'Selection'}
                                            {currentStep === 2 && 'Analysis'}
                                            {currentStep === 3 && 'Results'}
                                        </div>
                                    </div>

                                    <p className="text-slate-600 mb-8 text-lg">
                                        {steps[currentStep].description}
                                    </p>

                                    {/* Step-specific content */}
                                    {currentStep === 0 && (
                                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center mb-6">
                                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                                                <FaUpload className="text-blue-500 text-2xl" />
                                            </div>
                                            <h4 className="font-semibold text-lg mb-2 text-slate-800">Upload your resume</h4>
                                            <p className="text-slate-500">Drag & drop your file here or browse files</p>
                                            <p className="text-sm text-slate-400 mt-2">Supported formats: PDF, DOCX, TXT (Max: 5MB)</p>
                                        </div>
                                    )}

                                    {currentStep === 1 && (
                                        <div className="grid grid-cols-2 gap-4 mb-6">
                                            {['Data Engineering', 'AI/ML', 'Software Development', 'MBA Programs'].map((domain, index) => (
                                                <div key={index} className="border border-slate-200 rounded-xl p-4 text-center hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer">
                                                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mb-2 mx-auto">
                                                        <FaUserTie className="text-purple-500" />
                                                    </div>
                                                    <span className="text-sm font-medium text-slate-800">{domain}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {currentStep === 2 && (
                                        <div className="bg-slate-50 rounded-xl p-6 mb-6">
                                            <div className="flex items-center justify-center mb-4">
                                                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center animate-pulse">
                                                    <FaCogs className="text-amber-500 text-xl" />
                                                </div>
                                            </div>
                                            <div className="text-center">
                                                <h4 className="font-semibold text-lg mb-2 text-slate-800">Analysis in Progress</h4>
                                                <p className="text-slate-500">Our AI is analyzing your resume content...</p>
                                                <div className="mt-4 w-full bg-slate-200 rounded-full h-2">
                                                    <div className="bg-amber-500 h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {currentStep === 3 && (
                                        <div className="bg-green-50 rounded-xl p-6 mb-6">
                                            <div className="flex items-center justify-center mb-4">
                                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                                    <FaChartLine className="text-green-500 text-xl" />
                                                </div>
                                            </div>
                                            <div className="text-center">
                                                <h4 className="font-semibold text-lg mb-2 text-slate-800">Analysis Complete!</h4>
                                                <p className="text-slate-500">Your resume has been analyzed successfully.</p>
                                                <button className="mt-4 bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-6 rounded-lg transition-colors">
                                                    View Detailed Report
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    {/* Navigation controls */}
                                    <div className="flex justify-between items-center pt-6 border-t border-slate-200">
                                        <div className="flex space-x-2">
                                            <button 
                                                onClick={toggleAutoPlay}
                                                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
                                                title={isAutoPlaying ? "Pause auto-play" : "Start auto-play"}
                                            >
                                                {isAutoPlaying ? <FaPause /> : <FaPlay />}
                                            </button>
                                            <button 
                                                onClick={resetSteps}
                                                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
                                                title="Reset to beginning"
                                            >
                                                <FaRedo />
                                            </button>
                                        </div>
                                        <div className="flex space-x-3">
                                            <button 
                                                onClick={prevStep}
                                                disabled={currentStep === 0}
                                                className="flex items-center px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                            >
                                                <FaArrowLeft className="mr-2" />
                                                Previous
                                            </button>
                                            <button 
                                                onClick={nextStep}
                                                className="flex items-center px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 transition-all"
                                            >
                                                {currentStep === steps.length - 1 ? 'Finish' : 'Next Step'}
                                                <FaArrowRight className="ml-2" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Steps;