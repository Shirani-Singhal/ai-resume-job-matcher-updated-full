import React, { useState, useRef, useCallback } from 'react';
import { FaCloudUploadAlt, FaSpinner, FaCheckCircle, FaChartBar, FaUserTie, FaLightbulb, FaFilePdf, FaFileWord, FaTimes } from 'react-icons/fa';

const ResumeAnalysis = () => {
    const [fileName, setFileName] = useState('');
    const [file, setFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisComplete, setAnalysisComplete] = useState(false);
    const [selectedDomain, setSelectedDomain] = useState(null);
    const [analysisResults, setAnalysisResults] = useState(null);
    const fileInputRef = useRef(null);

    const jobDomains = [
        {
            id: 'mba',
            name: 'MBA Programs',
            icon: <FaUserTie className="text-xl" />,
            description: 'Leadership-focused resumes for business schools',
            color: 'from-blue-500 to-cyan-500',
            selected: false
        },
        {
            id: 'data-engineering',
            name: 'Data Engineering',
            icon: <FaChartBar className="text-xl" />,
            description: 'Technical skills and data pipeline experience',
            color: 'from-purple-500 to-pink-500',
            selected: false
        },
        {
            id: 'data-analysis',
            name: 'Data Analysis',
            icon: <FaChartBar className="text-xl" />,
            description: 'Analytical skills and statistical knowledge',
            color: 'from-green-500 to-teal-500',
            selected: false
        },
        {
            id: 'ai-ml',
            name: 'AI/ML Roles',
            icon: <FaLightbulb className="text-xl" />,
            description: 'AI projects and machine learning expertise',
            color: 'from-amber-500 to-orange-500',
            selected: false
        },
        {
            id: 'software-dev',
            name: 'Software Development',
            icon: <FaChartBar className="text-xl" />,
            description: 'Coding skills and development methodologies',
            color: 'from-indigo-500 to-blue-500',
            selected: false
        },
        {
            id: 'product-mgmt',
            name: 'Product Management',
            icon: <FaUserTie className="text-xl" />,
            description: 'Product strategy and leadership skills',
            color: 'from-red-500 to-rose-500',
            selected: false
        }
    ];

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
        
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) {
            processFile(droppedFile);
        }
    }, []);

    const handleFileChange = (e) => {
        if (e.target.files.length) {
            processFile(e.target.files[0]);
        }
    };

    const processFile = (file) => {
        // Check file type
        const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
        if (!validTypes.includes(file.type)) {
            alert('Please upload a PDF, DOCX, or TXT file.');
            return;
        }

        // Check file size (5MB max)
        if (file.size > 5 * 1024 * 1024) {
            alert('File size exceeds 5MB limit.');
            return;
        }

        setFile(file);
        setFileName(file.name);
    };

    const removeFile = () => {
        setFile(null);
        setFileName('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const analyzeResume = () => {
        if (!file) {
            alert('Please upload a resume first.');
            return;
        }

        if (!selectedDomain) {
            alert('Please select a target job domain.');
            return;
        }

        setIsAnalyzing(true);

        // Simulate analysis process
        setTimeout(() => {
            setIsAnalyzing(false);
            setAnalysisComplete(true);
            
            // Mock analysis results
            setAnalysisResults({
                score: 78,
                strengths: [
                    'Strong technical skills section',
                    'Good project descriptions',
                    'Clear contact information'
                ],
                improvements: [
                    'Add more quantifiable achievements',
                    'Include more industry-specific keywords',
                    'Shorten overall length to 2 pages'
                ],
                keywords: ['Python', 'Data Analysis', 'Machine Learning', 'SQL', 'AWS'],
                atsScore: 82,
                domainSpecificTips: [
                    'Highlight more leadership experience for MBA applications',
                    'Include specific data engineering frameworks like Apache Spark',
                    'Add metrics to quantify your impact'
                ]
            });
        }, 3000);
    };

    const resetAnalysis = () => {
        setAnalysisComplete(false);
        setAnalysisResults(null);
        setFile(null);
        setFileName('');
        setSelectedDomain(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const selectDomain = (domainId) => {
        setSelectedDomain(domainId);
    };

    const getFileIcon = () => {
        if (!file) return null;
        
        if (file.type === 'application/pdf') {
            return <FaFilePdf className="text-red-500 text-2xl" />;
        } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            return <FaFileWord className="text-blue-500 text-2xl" />;
        } else {
            return <FaFilePdf className="text-gray-500 text-2xl" />;
        }
    };

    return (
        <section id="demo" className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-slate-800 mb-4">AI Resume Analysis</h2>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        Upload your resume and select your target job domain for personalized feedback and optimization suggestions.
                    </p>
                </div>
                
                {!analysisComplete ? (
                    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-slate-800 mb-4">Select Target Job Domain</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {jobDomains.map((domain) => (
                                    <div
                                        key={domain.id}
                                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                                            selectedDomain === domain.id
                                                ? `border-blue-500 bg-blue-50 shadow-md`
                                                : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                                        }`}
                                        onClick={() => selectDomain(domain.id)}
                                    >
                                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${domain.color} flex items-center justify-center text-white mb-3`}>
                                            {domain.icon}
                                        </div>
                                        <h4 className="font-semibold text-slate-800 mb-1">{domain.name}</h4>
                                        <p className="text-sm text-slate-600">{domain.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div 
                            id="dropZone" 
                            className={`border-2 border-dashed rounded-2xl p-8 text-center mb-6 cursor-pointer transition-all duration-300 ${
                                isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
                            }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            {file ? (
                                <div className="flex flex-col items-center">
                                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                        <FaCheckCircle className="text-green-500 text-2xl" />
                                    </div>
                                    <div className="flex items-center mb-2">
                                        {getFileIcon()}
                                        <span className="ml-2 font-medium text-slate-800">{fileName}</span>
                                    </div>
                                    <button 
                                        type="button" 
                                        className="text-red-500 text-sm hover:text-red-700 mt-2"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeFile();
                                        }}
                                    >
                                        Remove file
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                                        <FaCloudUploadAlt className="text-blue-500 text-2xl" />
                                    </div>
                                    <h3 className="font-semibold text-lg mb-2 text-slate-800">Upload your resume</h3>
                                    <p className="text-slate-500">
                                        Drag & drop your file here or <span className="text-blue-600 font-medium">browse files</span>
                                    </p>
                                    <p className="text-sm text-slate-400 mt-2">Supported formats: PDF, DOCX, TXT (Max: 5MB)</p>
                                </>
                            )}
                            <input 
                                type="file" 
                                className="hidden" 
                                id="fileInput" 
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                accept=".pdf,.docx,.txt"
                            />
                        </div>
                        
                        <button 
                            onClick={analyzeResume} 
                            disabled={!file || !selectedDomain || isAnalyzing}
                            className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center ${
                                (!file || !selectedDomain || isAnalyzing) 
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                                    : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl'
                            }`}
                        >
                            {isAnalyzing ? (
                                <>
                                    <FaSpinner className="animate-spin mr-2" />
                                    Analyzing...
                                </>
                            ) : (
                                'Analyze Resume'
                            )}
                        </button>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-bold text-slate-800">Analysis Results</h3>
                            <button 
                                onClick={resetAnalysis}
                                className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
                            >
                                <FaTimes className="mr-1" />
                                New Analysis
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="bg-blue-50 p-6 rounded-xl text-center">
                                <div className="text-4xl font-bold text-blue-600 mb-2">{analysisResults.score}%</div>
                                <div className="text-sm text-blue-800">Overall Score</div>
                            </div>
                            <div className="bg-green-50 p-6 rounded-xl text-center">
                                <div className="text-4xl font-bold text-green-600 mb-2">{analysisResults.atsScore}%</div>
                                <div className="text-sm text-green-800">ATS Compatibility</div>
                            </div>
                            <div className="bg-amber-50 p-6 rounded-xl text-center">
                                <div className="text-4xl font-bold text-amber-600 mb-2">{analysisResults.keywords.length}</div>
                                <div className="text-sm text-amber-800">Keywords Matched</div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                                    <FaCheckCircle className="text-green-500 mr-2" />
                                    Strengths
                                </h4>
                                <ul className="space-y-3">
                                    {analysisResults.strengths.map((strength, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></span>
                                            <span className="text-slate-700">{strength}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                                    <FaLightbulb className="text-amber-500 mr-2" />
                                    Areas for Improvement
                                </h4>
                                <ul className="space-y-3">
                                    {analysisResults.improvements.map((improvement, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="w-2 h-2 bg-amber-500 rounded-full mt-2 mr-3"></span>
                                            <span className="text-slate-700">{improvement}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h4 className="text-lg font-semibold text-slate-800 mb-4">Recommended Keywords</h4>
                            <div className="flex flex-wrap gap-2">
                                {analysisResults.keywords.map((keyword, index) => (
                                    <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                                        {keyword}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mt-8">
                            <h4 className="text-lg font-semibold text-slate-800 mb-4">Domain-Specific Tips</h4>
                            <ul className="space-y-3 bg-slate-50 p-4 rounded-xl">
                                {analysisResults.domainSpecificTips.map((tip, index) => (
                                    <li key={index} className="flex items-start">
                                        <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3"></span>
                                        <span className="text-slate-700">{tip}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-8 text-center">
                            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-8 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
                                Download Detailed Report
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ResumeAnalysis;