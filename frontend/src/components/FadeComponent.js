import React, { useState, useEffect } from 'react';
import '../styles/styles.css';

const AdvancedFadeComponent = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [animationType, setAnimationType] = useState('fade');
    const [duration, setDuration] = useState(500);
    const [direction, setDirection] = useState('in');
    const [easing, setEasing] = useState('ease-in-out');
    const [showControls, setShowControls] = useState(false);

    // Reset animation when type or duration changes
    useEffect(() => {
        if (isVisible) {
            setIsVisible(false);
            setTimeout(() => setIsVisible(true), 100);
        }
    }, [animationType, duration, easing, direction]);

    const getAnimationClass = () => {
        if (!isVisible) return '';
        
        switch (animationType) {
            case 'fade':
                return direction === 'in' ? 'fade-in' : 'fade-out';
            case 'slide':
                return direction === 'in' ? 'slide-in' : 'slide-out';
            case 'zoom':
                return direction === 'in' ? 'zoom-in' : 'zoom-out';
            case 'bounce':
                return direction === 'in' ? 'bounce-in' : 'bounce-out';
            case 'flip':
                return direction === 'in' ? 'flip-in' : 'flip-out';
            default:
                return 'fade-in';
        }
    };

    const getAnimationStyle = () => {
        return {
            animationDuration: `${duration}ms`,
            animationTimingFunction: easing,
            WebkitAnimationDuration: `${duration}ms`,
            WebkitAnimationTimingFunction: easing,
        };
    };

    return (
        <div className="advanced-fade-container">
            <h2 className="animation-title">Advanced Animation Demo</h2>
            
            <div className="controls-toggle" onClick={() => setShowControls(!showControls)}>
                {showControls ? 'Hide Controls' : 'Show Controls'} 
                <span className={`toggle-arrow ${showControls ? 'open' : ''}`}>▼</span>
            </div>
            
            {showControls && (
                <div className="controls-panel">
                    <div className="control-group">
                        <label>Animation Type:</label>
                        <select 
                            value={animationType} 
                            onChange={(e) => setAnimationType(e.target.value)}
                            className="control-select"
                        >
                            <option value="fade">Fade</option>
                            <option value="slide">Slide</option>
                            <option value="zoom">Zoom</option>
                            <option value="bounce">Bounce</option>
                            <option value="flip">Flip</option>
                        </select>
                    </div>
                    
                    <div className="control-group">
                        <label>Direction:</label>
                        <div className="radio-group">
                            <label>
                                <input 
                                    type="radio" 
                                    value="in" 
                                    checked={direction === 'in'} 
                                    onChange={() => setDirection('in')} 
                                />
                                In
                            </label>
                            <label>
                                <input 
                                    type="radio" 
                                    value="out" 
                                    checked={direction === 'out'} 
                                    onChange={() => setDirection('out')} 
                                />
                                Out
                            </label>
                        </div>
                    </div>
                    
                    <div className="control-group">
                        <label>Duration: {duration}ms</label>
                        <input 
                            type="range" 
                            min="100" 
                            max="2000" 
                            step="100"
                            value={duration} 
                            onChange={(e) => setDuration(parseInt(e.target.value))}
                            className="control-slider"
                        />
                    </div>
                    
                    <div className="control-group">
                        <label>Easing:</label>
                        <select 
                            value={easing} 
                            onChange={(e) => setEasing(e.target.value)}
                            className="control-select"
                        >
                            <option value="ease">Ease</option>
                            <option value="ease-in">Ease In</option>
                            <option value="ease-out">Ease Out</option>
                            <option value="ease-in-out">Ease In Out</option>
                            <option value="linear">Linear</option>
                            <option value="cubic-bezier(0.68, -0.55, 0.27, 1.55)">Bounce</option>
                        </select>
                    </div>
                </div>
            )}
            
            <div className="animation-buttons">
                <button 
                    onClick={() => setIsVisible(!isVisible)}
                    className={`toggle-button ${isVisible ? 'active' : ''}`}
                >
                    {isVisible ? 'Hide' : 'Show'} Content
                </button>
                
                <button 
                    onClick={() => {
                        setIsVisible(true);
                        setTimeout(() => setIsVisible(false), duration + 100);
                    }}
                    className="auto-toggle-button"
                >
                    Auto Toggle
                </button>
            </div>
            
            <div className={`animated-content ${getAnimationClass()}`} style={getAnimationStyle()}>
                <div className="content-card">
                    <h3>Animation Preview</h3>
                    <p>This content demonstrates the {animationType} animation with {duration}ms duration.</p>
                    <div className="animation-preview">
                        <div className="preview-object"></div>
                    </div>
                    <p>Current easing: {easing}</p>
                </div>
            </div>
            
            <div className="animation-info">
                <h4>Animation Details</h4>
                <p>Type: <span className="info-value">{animationType}</span></p>
                <p>Direction: <span className="info-value">{direction}</span></p>
                <p>Duration: <span className="info-value">{duration}ms</span></p>
                <p>Easing: <span className="info-value">{easing}</span></p>
            </div>
        </div>
    );
};

export default AdvancedFadeComponent;