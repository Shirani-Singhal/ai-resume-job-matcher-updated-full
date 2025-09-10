import React, { useState } from 'react';
import { FaPlay, FaPause, FaRedo, FaCopy, FaChevronDown, FaChevronUp, FaCog } from 'react-icons/fa';

const TransitionComponent = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [transitionType, setTransitionType] = useState('fade');
    const [duration, setDuration] = useState(0.5);
    const [timingFunction, setTimingFunction] = useState('ease-in-out');
    const [delay, setDelay] = useState(0);
    const [showControls, setShowControls] = useState(true);
    const [isPlaying, setIsPlaying] = useState(true);
    const [copySuccess, setCopySuccess] = useState('');

    const transitionStyles = {
        fade: {
            base: {
                opacity: isVisible ? 1 : 0,
                transition: `all ${duration}s ${timingFunction} ${delay}s`
            }
        },
        slide: {
            base: {
                transform: isVisible ? 'translateX(0)' : 'translateX(-100px)',
                opacity: isVisible ? 1 : 0,
                transition: `all ${duration}s ${timingFunction} ${delay}s`
            }
        },
        scale: {
            base: {
                transform: isVisible ? 'scale(1)' : 'scale(0.5)',
                opacity: isVisible ? 1 : 0,
                transition: `all ${duration}s ${timingFunction} ${delay}s`
            }
        },
        rotate: {
            base: {
                transform: isVisible ? 'rotate(0deg)' : 'rotate(180deg)',
                opacity: isVisible ? 1 : 0,
                transition: `all ${duration}s ${timingFunction} ${delay}s`
            }
        },
        bounce: {
            base: {
                transform: isVisible ? 'translateY(0)' : 'translateY(-50px)',
                opacity: isVisible ? 1 : 0,
                transition: `all ${duration}s ${timingFunction} ${delay}s`
            }
        },
        color: {
            base: {
                backgroundColor: isVisible ? '#4F46E5' : '#EF4444',
                color: isVisible ? '#FFFFFF' : '#000000',
                transform: isVisible ? 'scale(1)' : 'scale(0.95)',
                transition: `all ${duration}s ${timingFunction} ${delay}s`
            }
        }
    };

    const timingFunctions = [
        'ease',
        'ease-in',
        'ease-out',
        'ease-in-out',
        'linear',
        'step-start',
        'step-end'
    ];

    const togglePlay = () => {
        setIsPlaying(!isPlaying);
        if (!isPlaying) {
            setIsVisible(false);
            setTimeout(() => setIsVisible(true), 100);
        }
    };

    const resetAnimation = () => {
        setIsVisible(false);
        setTimeout(() => setIsVisible(true), 100);
    };

    const copyCodeToClipboard = () => {
        const code = `.transition-element {
  transition: all ${duration}s ${timingFunction} ${delay}s;
}

.transition-element.active {
  ${transitionType === 'fade' ? 'opacity: 1;' : ''}
  ${transitionType === 'slide' ? 'transform: translateX(0); opacity: 1;' : ''}
  ${transitionType === 'scale' ? 'transform: scale(1); opacity: 1;' : ''}
  ${transitionType === 'rotate' ? 'transform: rotate(0deg); opacity: 1;' : ''}
  ${transitionType === 'bounce' ? 'transform: translateY(0); opacity: 1;' : ''}
  ${transitionType === 'color' ? 'background-color: #4F46E5; color: #FFFFFF; transform: scale(1);' : ''}
}

.transition-element:not(.active) {
  ${transitionType === 'fade' ? 'opacity: 0;' : ''}
  ${transitionType === 'slide' ? 'transform: translateX(-100px); opacity: 0;' : ''}
  ${transitionType === 'scale' ? 'transform: scale(0.5); opacity: 0;' : ''}
  ${transitionType === 'rotate' ? 'transform: rotate(180deg); opacity: 0;' : ''}
  ${transitionType === 'bounce' ? 'transform: translateY(-50px); opacity: 0;' : ''}
  ${transitionType === 'color' ? 'background-color: #EF4444; color: #000000; transform: scale(0.95);' : ''}
}`;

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

    const getTransitionName = () => {
        switch (transitionType) {
            case 'fade': return 'Fade';
            case 'slide': return 'Slide';
            case 'scale': return 'Scale';
            case 'rotate': return 'Rotate';
            case 'bounce': return 'Bounce';
            case 'color': return 'Color Change';
            default: return 'Transition';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12 px-4">
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="p-6 border-b border-slate-200">
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">CSS Transition Playground</h1>
                    <p className="text-slate-600">Experiment with different CSS transitions and properties</p>
                </div>

                <div className="p-6 bg-slate-50 border-b border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-slate-800">Transition Preview</h2>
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
                            <div
                                style={transitionStyles[transitionType].base}
                                className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl shadow-lg flex items-center justify-center text-white font-semibold"
                            >
                                {getTransitionName()}
                            </div>
                        )}
                    </div>
                </div>

                {showControls && (
                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Transition Type</label>
                                <select
                                    value={transitionType}
                                    onChange={(e) => setTransitionType(e.target.value)}
                                    className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="fade">Fade</option>
                                    <option value="slide">Slide</option>
                                    <option value="scale">Scale</option>
                                    <option value="rotate">Rotate</option>
                                    <option value="bounce">Bounce</option>
                                    <option value="color">Color Change</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Timing Function</label>
                                <select
                                    value={timingFunction}
                                    onChange={(e) => setTimingFunction(e.target.value)}
                                    className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    {timingFunctions.map(func => (
                                        <option key={func} value={func}>{func}</option>
                                    ))}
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
                                <h3 className="text-lg font-semibold text-slate-800 flex items-center">
                                    <FaCog className="mr-2" />
                                    CSS Code
                                </h3>
                                <button
                                    onClick={copyCodeToClipboard}
                                    className="flex items-center text-sm bg-blue-500 text-white py-1 px-3 rounded-md hover:bg-blue-600 transition-colors"
                                >
                                    <FaCopy className="mr-1" />
                                    {copySuccess || 'Copy Code'}
                                </button>
                            </div>
                            <pre className="bg-slate-800 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm">
                                {`.transition-element {
  transition: all ${duration}s ${timingFunction} ${delay}s;
}

.transition-element.active {
  ${transitionType === 'fade' ? 'opacity: 1;' : ''}
  ${transitionType === 'slide' ? 'transform: translateX(0); opacity: 1;' : ''}
  ${transitionType === 'scale' ? 'transform: scale(1); opacity: 1;' : ''}
  ${transitionType === 'rotate' ? 'transform: rotate(0deg); opacity: 1;' : ''}
  ${transitionType === 'bounce' ? 'transform: translateY(0); opacity: 1;' : ''}
  ${transitionType === 'color' ? 'background-color: #4F46E5; color: #FFFFFF; transform: scale(1);' : ''}
}

.transition-element:not(.active) {
  ${transitionType === 'fade' ? 'opacity: 0;' : ''}
  ${transitionType === 'slide' ? 'transform: translateX(-100px); opacity: 0;' : ''}
  ${transitionType === 'scale' ? 'transform: scale(0.5); opacity: 0;' : ''}
  ${transitionType === 'rotate' ? 'transform: rotate(180deg); opacity: 0;' : ''}
  ${transitionType === 'bounce' ? 'transform: translateY(-50px); opacity: 0;' : ''}
  ${transitionType === 'color' ? 'background-color: #EF4444; color: #000000; transform: scale(0.95);' : ''}
}`}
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
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">About CSS Transitions</h3>
                    <p className="text-slate-600">
                        CSS transitions provide a way to control animation speed when changing CSS properties.
                        Instead of having property changes take effect immediately, you can cause the changes
                        in a property to take place over a period of time.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default TransitionComponent;