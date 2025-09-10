import { useState, useRef, useCallback } from 'react';
import axios from 'axios';

export const useResumeAnalysis = () => {
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [progress, setProgress] = useState(0);
    const [analysisHistory, setAnalysisHistory] = useState([]);
    const [isPaused, setIsPaused] = useState(false);
    
    const cancelRequestRef = useRef(null);
    const analysisQueueRef = useRef([]);
    const currentFileRef = useRef(null);

    // Validate file before uploading
    const validateFile = (file) => {
        const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
        const maxSize = 5 * 1024 * 1024; // 5MB

        if (!validTypes.includes(file.type)) {
            throw new Error('Please upload a PDF, DOCX, or TXT file.');
        }

        if (file.size > maxSize) {
            throw new Error('File size exceeds 5MB limit.');
        }

        return true;
    };

    // Generate a unique ID for each analysis
    const generateAnalysisId = () => {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    };

    // Save to analysis history
    const saveToHistory = (file, results) => {
        const analysis = {
            id: generateAnalysisId(),
            timestamp: new Date().toISOString(),
            fileName: file.name,
            fileType: file.type,
            fileSize: file.size,
            results: results
        };

        setAnalysisHistory(prev => [analysis, ...prev.slice(0, 9)]); // Keep last 10 analyses
        localStorage.setItem('resumeAnalysisHistory', JSON.stringify([analysis, ...analysisHistory.slice(0, 9)]));
    };

    // Load analysis history from localStorage
    const loadHistory = useCallback(() => {
        const savedHistory = localStorage.getItem('resumeAnalysisHistory');
        if (savedHistory) {
            setAnalysisHistory(JSON.parse(savedHistory));
        }
    }, []);

    // Clear analysis history
    const clearHistory = useCallback(() => {
        setAnalysisHistory([]);
        localStorage.removeItem('resumeAnalysisHistory');
    }, []);

    // Get analysis by ID
    const getAnalysisById = useCallback((id) => {
        return analysisHistory.find(analysis => analysis.id === id);
    }, [analysisHistory]);

    // Retry analysis
    const retryAnalysis = useCallback(async (analysisId) => {
        const analysis = getAnalysisById(analysisId);
        if (analysis && currentFileRef.current) {
            return await analyzeResume(currentFileRef.current);
        }
        return null;
    }, [getAnalysisById]);

    // Cancel current analysis
    const cancelAnalysis = useCallback(() => {
        if (cancelRequestRef.current) {
            cancelRequestRef.current.cancel('Analysis cancelled by user');
        }
        setLoading(false);
        setProgress(0);
        setError(null);
    }, []);

    // Pause/resume analysis (simulated)
    const togglePause = useCallback(() => {
        setIsPaused(prev => !prev);
        // In a real implementation, this would communicate with the backend
        // to pause/resume processing if supported by the API
    }, []);

    // Simulate progress for better UX
    const simulateProgress = useCallback(() => {
        return new Promise((resolve) => {
            let currentProgress = 0;
            const interval = setInterval(() => {
                if (!isPaused) {
                    currentProgress += Math.random() * 5;
                    if (currentProgress >= 100) {
                        currentProgress = 100;
                        clearInterval(interval);
                        resolve();
                    }
                    setProgress(currentProgress);
                }
            }, 200);
        });
    }, [isPaused]);

    // Main analysis function
    const analyzeResume = async (file, options = {}) => {
        // Reset states
        setError(null);
        setProgress(0);
        currentFileRef.current = file;

        try {
            // Validate file
            validateFile(file);
            
            setLoading(true);
            setIsPaused(false);

            const formData = new FormData();
            formData.append('resume', file);
            
            // Add additional options to formData if provided
            if (options.domain) {
                formData.append('domain', options.domain);
            }
            if (options.analysisType) {
                formData.append('analysisType', options.analysisType);
            }

            // Create cancel token
            const cancelTokenSource = axios.CancelToken.source();
            cancelRequestRef.current = cancelTokenSource;

            // Simulate progress (in real app, you might use axios progress event)
            await simulateProgress();

            // Make API request
            const response = await axios.post('http://localhost:5000/api/analyze', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
                cancelToken: cancelTokenSource.token,
                onUploadProgress: (progressEvent) => {
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    );
                    setProgress(percentCompleted);
                },
                timeout: 30000, // 30 second timeout
            });

            setResults(response.data);
            saveToHistory(file, response.data);
            
            return response.data;
        } catch (error) {
            if (axios.isCancel(error)) {
                setError('Analysis was cancelled');
            } else if (error.response) {
                // Server responded with error status
                setError(`Server error: ${error.response.status} - ${error.response.data.message || 'Unknown error'}`);
            } else if (error.request) {
                // Request made but no response received
                setError('Network error. Please check your connection and try again.');
            } else {
                // Other errors
                setError(error.message || 'An unexpected error occurred');
            }
            throw error;
        } finally {
            setLoading(false);
            setProgress(0);
            cancelRequestRef.current = null;
        }
    };

    // Batch analysis (queue multiple files)
    const analyzeMultipleResumes = async (files, options = {}) => {
        analysisQueueRef.current = files;
        const results = [];

        for (const file of files) {
            if (cancelRequestRef.current) break; // Stop if cancelled
            
            try {
                const result = await analyzeResume(file, options);
                results.push({ file: file.name, success: true, data: result });
            } catch (error) {
                results.push({ file: file.name, success: false, error: error.message });
            }
        }

        return results;
    };

    // Export results
    const exportResults = useCallback((format = 'json') => {
        if (!results) return null;

        let output;
        switch (format) {
            case 'json':
                output = JSON.stringify(results, null, 2);
                break;
            case 'text':
                output = generateTextReport(results);
                break;
            case 'csv':
                output = generateCSVReport(results);
                break;
            default:
                output = JSON.stringify(results, null, 2);
        }

        return output;
    }, [results]);

    // Generate text report from results
    const generateTextReport = (results) => {
        if (!results) return '';
        
        let report = `Resume Analysis Report\n`;
        report += `Generated on: ${new Date().toLocaleString()}\n\n`;
        
        if (results.score) {
            report += `Overall Score: ${results.score}/100\n`;
        }
        
        if (results.strengths && results.strengths.length) {
            report += `\nStrengths:\n`;
            results.strengths.forEach((strength, index) => {
                report += `${index + 1}. ${strength}\n`;
            });
        }
        
        if (results.improvements && results.improvements.length) {
            report += `\nAreas for Improvement:\n`;
            results.improvements.forEach((improvement, index) => {
                report += `${index + 1}. ${improvement}\n`;
            });
        }
        
        return report;
    };

    // Generate CSV report from results
    const generateCSVReport = (results) => {
        if (!results) return '';
        
        let csv = 'Category,Item,Score,Feedback\n';
        
        if (results.categories) {
            results.categories.forEach(category => {
                csv += `"${category.name}",Overall,${category.score},"${category.feedback}"\n`;
                
                if (category.details) {
                    category.details.forEach(detail => {
                        csv += `,"${detail.name}",${detail.score || ''},"${detail.feedback}"\n`;
                    });
                }
            });
        }
        
        return csv;
    };

    return {
        analyzeResume,
        analyzeMultipleResumes,
        cancelAnalysis,
        retryAnalysis,
        togglePause,
        exportResults,
        clearHistory,
        loadHistory,
        getAnalysisById,
        results,
        loading,
        error,
        progress,
        isPaused,
        analysisHistory,
        currentFile: currentFileRef.current
    };
};