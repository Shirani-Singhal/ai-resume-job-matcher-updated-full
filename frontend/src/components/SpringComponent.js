import React, { useState } from 'react';
import { useSpring, animated, config } from 'react-spring';
import { FaPlay, FaPause, FaRedo, FaCopy, FaChevronDown, FaChevronUp, FaCode } from 'react-icons/fa';

const SpringComponent = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [animationType, setAnimationType] = useState('fade');
    const [springConfig, setSpringConfig] = useState('default');
    const [showControls, setShowControls] = useState(true);
    const [copySuccess, setCopySuccess] = useState('');
    const [isPlaying, setIsPlaying] = useState(true);

    // Spring configuration options
    const configOptions = {
        default: config.default,
        gentle: config.gentle,
        wobbly: config.wobbly,
        stiff: config.stiff,
        slow: config.slow,
        molasses: config.molasses
    };

    // Animation variants
    const getAnimationProps = () => {
        const baseConfig = configOptions[springConfig];
        
        switch (animationType) {
            case 'fade':
                return {
                    opacity: isVisible ? 1 : 0,
                    config: baseConfig
                };
            case 'slide':
                return {
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0px)' : 'translateY(-50px)',
                    config: baseConfig
                };
            case 'scale':
                return {
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'scale(1)' : 'scale(0.5)',
                    config: baseConfig
                };
            case 'rotate':
                return {
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'rotate(0deg)' : 'rotate(180deg)',
                    config: baseConfig
                };
            case 'blur':
                return {
                    opacity: isVisible ? 1 : 0,
                    filter: isVisible ? 'blur(0px)' : 'blur(10px)',
                    config: baseConfig
                };
            case 'color':
                return {
                    color: isVisible ? '#4F46E5' : '#EF4444',
                    backgroundColor: isVisible ? 'rgba(199, 210, 254, 0.5)' : 'rgba(254, 202, 202, 0.5)',
                    config: baseConfig
                };
            default:
                return {
                    opacity: isVisible ? 1 : 0,
                    config: baseConfig
                };
        }
    };

    const props = useSpring(getAnimationProps());

    const togglePlay = () => {
        setIsPlaying(!isPlaying);
        if (!isPlaying) {
            // Reset animation when playing again
            setIsVisible(false);
            setTimeout(() => setIsVisible(true), 100);
        }
    };

    const resetAnimation = () => {
        setIsVisible(false);
        setTimeout(() => setIsVisible(true), 100);
    };

    const copyCodeToClipboard = () => {
        const code = `import { useSpring, animated } from 'react-spring';

const MyComponent = () => {
  const [isVisible, setIsVisible] = useState(true);
  
  const props = useSpring({
    ${animationType === 'fade' ? 'opacity: isVisible ? 1 : 0' : ''}
    ${animationType === 'slide' ? 'opacity: isVisible ? 1 : 0,\n    transform: isVisible ? "translateY(0px)" : "translateY(-50px)"' : ''}
    ${animationType === 'scale' ? 'opacity: isVisible ? 1 : 0,\n    transform: isVisible ? "scale(1)" : "scale(0.5)"' : ''}
    ${animationType === 'rotate' ? 'opacity: isVisible ? 1 : 0,\n    transform: isVisible ? "rotate(0deg)" : "rotate(180deg)"' : ''}
    ${animationType === 'blur' ? 'opacity: isVisible ? 1 : 0,\n    filter: isVisible ? "blur(0px)" : "blur(10px)"' : ''}
    ${animationType === 'color' ? 'color: isVisible ? "#4F46E5" : "#EF4444",\n    backgroundColor: isVisible ? "rgba(199, 210, 254, 0.5)" : "rgba(254, 202, 202, 0.5)"' : ''}
    config: config.${springConfig}
  });

  return (
    <animated.div style={props}>
      Your content here
    </animated.div>
  );
};`;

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

    const getAnimationName = () => {
        switch (animationType) {
            case 'fade': return 'Fade';
            case 'slide': return 'Slide';
            case 'scale': return 'Scale';
            case 'rotate': return 'Rotate';
            case 'blur': return 'Blur';
            case 'color': return 'Color Change';
            default: return 'Animation';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12 px-4">
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="p-6 border-b border-slate-200">
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">React Spring Animations</h1>
                    <p className="text-slate-600">Interactive playground for react-spring animations</p>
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
                            <animated.div
                                style={props}
                                className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl shadow-lg flex items-center justify-center text-white font-semibold"
                            >
                                {getAnimationName()}
                            </animated.div>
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
                                    <option value="blur">Blur</option>
                                    <option value="color">Color Change</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Spring Configuration</label>
                                <select
                                    value={springConfig}
                                    onChange={(e) => setSpringConfig(e.target.value)}
                                    className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="default">Default</option>
                                    <option value="gentle">Gentle</option>
                                    <option value="wobbly">Wobbly</option>
                                    <option value="stiff">Stiff</option>
                                    <option value="slow">Slow</option>
                                    <option value="molasses">Molasses</option>
                                </select>
                            </div>
                        </div>

                        <div className="bg-slate-100 rounded-lg p-4 mb-6">
                            <div className="flex justify-between items-center mb-2">
                                <h3 className="text-lg font-semibold text-slate-800 flex items-center">
                                    <FaCode className="mr-2" />
                                    Code Snippet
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
                                {`useSpring({
  ${animationType === 'fade' ? 'opacity: isVisible ? 1 : 0' : ''}
  ${animationType === 'slide' ? 'opacity: isVisible ? 1 : 0,\n  transform: isVisible ? "translateY(0px)" : "translateY(-50px)"' : ''}
  ${animationType === 'scale' ? 'opacity: isVisible ? 1 : 0,\n  transform: isVisible ? "scale(1)" : "scale(0.5)"' : ''}
  ${animationType === 'rotate' ? 'opacity: isVisible ? 1 : 0,\n  transform: isVisible ? "rotate(0deg)" : "rotate(180deg)"' : ''}
  ${animationType === 'blur' ? 'opacity: isVisible ? 1 : 0,\n  filter: isVisible ? "blur(0px)" : "blur(10px)"' : ''}
  ${animationType === 'color' ? 'color: isVisible ? "#4F46E5" : "#EF4444",\n  backgroundColor: isVisible ? "rgba(199, 210, 254, 0.5)" : "rgba(254, 202, 202, 0.5)"' : ''}
  config: config.${springConfig}
})`}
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
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">About React Spring</h3>
                    <p className="text-slate-600">
                        React Spring is a spring-physics based animation library that powers most UI animations.
                        It's different from other animation libraries because it uses physics-based properties
                        instead of durations or curves, creating more natural-looking animations.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SpringComponent;