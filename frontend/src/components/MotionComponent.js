import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaPause, FaRedo, FaCopy, FaChevronDown, FaChevronUp } from 'react-icons/fa';

const MotionComponent = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [animationType, setAnimationType] = useState('fade');
    const [duration, setDuration] = useState(0.5);
    const [delay, setDelay] = useState(0);
    const [easing, setEasing] = useState('easeInOut');
    const [isPlaying, setIsPlaying] = useState(true);
    const [showControls, setShowControls] = useState(true);
    const [copySuccess, setCopySuccess] = useState('');

    const animationVariants = {
        fade: {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 }
        },
        slide: {
            initial: { opacity: 0, y: -50 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: 50 }
        },
        scale: {
            initial: { opacity: 0, scale: 0.5 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 0.5 }
        },
        rotate: {
            initial: { opacity: 0, rotate: -180 },
            animate: { opacity: 1, rotate: 0 },
            exit: { opacity: 0, rotate: 180 }
        },
        bounce: {
            initial: { opacity: 0, y: -100 },
            animate: { 
                opacity: 1, 
                y: 0,
                transition: {
                    type: "spring",
                    damping: 10,
                    stiffness: 500
                }
            },
            exit: { opacity: 0, y: 100 }
        },
        flip: {
            initial: { opacity: 0, rotateX: -90 },
            animate: { opacity: 1, rotateX: 0 },
            exit: { opacity: 0, rotateX: 90 }
        }
    };

    const easingOptions = {
        easeInOut: [0.42, 0, 0.58, 1],
        easeOut: [0.25, 0.46, 0.45, 0.94],
        easeIn: [0.42, 0, 1, 1],
        linear: [0, 0, 1, 1],
        bounce: [0.68, -0.55, 0.27, 1.55]
    };

    const getTransition = () => {
        if (animationType === 'bounce') {
            return {
                type: "spring",
                damping: 10,
                stiffness: 500,
                delay: delay
            };
        }
        
        return {
            duration: duration,
            delay: delay,
            ease: easingOptions[easing]
        };
    };

    const resetAnimation = () => {
        setIsVisible(false);
        setTimeout(() => setIsVisible(true), 100);
    };

    const togglePlay = () => {
        setIsPlaying(!isPlaying);
        if (!isPlaying) {
            resetAnimation();
        }
    };

    const copyCodeToClipboard = () => {
        const code = `<motion.div
  initial={${JSON.stringify(animationVariants[animationType].initial)}}
  animate={${JSON.stringify(animationVariants[animationType].animate)}}
  exit={${JSON.stringify(animationVariants[animationType].exit)}}
  transition={${JSON.stringify(getTransition())}}
>
  Your content here
</motion.div>`;

        navigator.clipboard.writeText(code)
            .then(() => {
                setCopySuccess('Copied!');
                setTimeout(() => setCopySuccess(''), 2000);
            })
            .catch(err => {
                setCopySuccess('Failed to copy');
                console.error('Failed to copy: ', err);
            });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12 px-4">
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="p-6 border-b border-slate-200">
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">Advanced Motion Component</h1>
                    <p className="text-slate-600">Interactive Framer Motion playground with multiple animation options</p>
                </div>

                <div className="p-6 bg-slate-50 border-b border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-slate-800">Animation Preview</h2>
                        <div className="flex space-x-2">
                            <button
                                onClick={togglePlay}
                                className="p-2 bg-slate-200 rounded-lg hover:bg-slate-300 transition-colors"
                                title={isPlaying ? "Pause animation" : "Play animation"}
                            >
                                {isPlaying ? <FaPause /> : <FaPlay />}
                            </button>
                            <button
                                onClick={resetAnimation}
                                className="p-2 bg-slate-200 rounded-lg hover:bg-slate-300 transition-colors"
                                title="Reset animation"
                            >
                                <FaRedo />
                            </button>
                            <button
                                onClick={() => setShowControls(!showControls)}
                                className="p-2 bg-slate-200 rounded-lg hover:bg-slate-300 transition-colors"
                                title={showControls ? "Hide controls" : "Show controls"}
                            >
                                {showControls ? <FaChevronUp /> : <FaChevronDown />}
                            </button>
                        </div>
                    </div>

                    <div className="h-64 bg-white rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
                        {isPlaying && (
                            <motion.div
                                key={animationType + duration + delay + easing}
                                initial={animationVariants[animationType].initial}
                                animate={isVisible ? animationVariants[animationType].animate : animationVariants[animationType].exit}
                                exit={animationVariants[animationType].exit}
                                transition={getTransition()}
                                className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl shadow-lg flex items-center justify-center text-white font-semibold"
                            >
                                Hello!
                            </motion.div>
                        )}
                    </div>
                </div>

                {showControls && (
                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Animation Type</label>
                                <select
                                    value={animationType}
                                    onChange={(e) => setAnimationType(e.target.value)}
                                    className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="fade">Fade</option>
                                    <option value="slide">Slide</option>
                                    <option value="scale">Scale</option>
                                    <option value="rotate">Rotate</option>
                                    <option value="bounce">Bounce</option>
                                    <option value="flip">Flip</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Easing</label>
                                <select
                                    value={easing}
                                    onChange={(e) => setEasing(e.target.value)}
                                    className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="easeInOut">Ease In Out</option>
                                    <option value="easeOut">Ease Out</option>
                                    <option value="easeIn">Ease In</option>
                                    <option value="linear">Linear</option>
                                    <option value="bounce">Bounce</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Duration: {duration}s
                                </label>
                                <input
                                    type="range"
                                    min="0.1"
                                    max="3"
                                    step="0.1"
                                    value={duration}
                                    onChange={(e) => setDuration(parseFloat(e.target.value))}
                                    className="w-full"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Delay: {delay}s
                                </label>
                                <input
                                    type="range"
                                    min="0"
                                    max="2"
                                    step="0.1"
                                    value={delay}
                                    onChange={(e) => setDelay(parseFloat(e.target.value))}
                                    className="w-full"
                                />
                            </div>
                        </div>

                        <div className="bg-slate-100 rounded-lg p-4 mb-6">
                            <div className="flex justify-between items-center mb-2">
                                <h3 className="text-lg font-semibold text-slate-800">Code Snippet</h3>
                                <button
                                    onClick={copyCodeToClipboard}
                                    className="flex items-center text-sm bg-blue-500 text-white py-1 px-3 rounded-md hover:bg-blue-600 transition-colors"
                                >
                                    <FaCopy className="mr-1" />
                                    {copySuccess || 'Copy Code'}
                                </button>
                            </div>
                            <pre className="bg-slate-800 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm">
                                {`<motion.div
  initial={${JSON.stringify(animationVariants[animationType].initial, null, 2)}}
  animate={${JSON.stringify(animationVariants[animationType].animate, null, 2)}}
  exit={${JSON.stringify(animationVariants[animationType].exit, null, 2)}}
  transition={${JSON.stringify(getTransition(), null, 2)}}
>
  Your content here
</motion.div>`}
                            </pre>
                        </div>

                        <div className="flex space-x-4">
                            <button
                                onClick={() => setIsVisible(!isVisible)}
                                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:-translate-y-0.5"
                            >
                                {isVisible ? 'Hide Element' : 'Show Element'}
                            </button>
                        </div>
                    </div>
                )}

                <div className="p-6 bg-slate-100 border-t border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">About This Component</h3>
                    <p className="text-slate-600">
                        This interactive component demonstrates the power of Framer Motion for creating smooth,
                        customizable animations in React. Use the controls to experiment with different animation types,
                        durations, and easing functions.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default MotionComponent;