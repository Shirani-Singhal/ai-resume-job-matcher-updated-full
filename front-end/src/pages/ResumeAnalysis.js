import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FileText, Download, TrendingUp, AlertCircle } from 'lucide-react';
import ResumeUpload from '../components/ResumeUpload';
import ATSResult from '../components/ATSResult';
import JobCard from '../components/JobCard';
import { useAuth } from '../hooks/useAuth';

const ResumeAnalysis = () => {
  const { user } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [selectedResume, setSelectedResume] = useState('');
  const [selectedJob, setSelectedJob] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [comparisonResumes, setComparisonResumes] = useState([]);
  const [comparisonResults, setComparisonResults] = useState(null);
  const [loadingJobs, setLoadingJobs] = useState(true);

  useEffect(() => {
    fetchResumes();
    fetchJobs();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await axios.get('/api/resumes');
      setResumes(response.data);
      if (response.data.length > 0) {
        setSelectedResume(response.data[0]._id);
      }
    } catch (error) {
      console.error('Failed to load resumes:', error);
      toast.error('Failed to load resumes');
    }
  };

  const fetchJobs = async () => {
    try {
      setLoadingJobs(true);
      const response = await axios.get('/api/jobs');
      setJobs(response.data);
      if (response.data.length > 0) {
        setSelectedJob(response.data[0]._id);
      }
    } catch (error) {
      console.error('Failed to load jobs:', error);
      toast.error('Failed to load jobs');
    } finally {
      setLoadingJobs(false);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedResume) {
      toast.error('Please select a resume first');
      return;
    }

    if (!selectedJob) {
      toast.error('Please select a job to analyze against');
      return;
    }

    setAnalyzing(true);
    try {
      const response = await axios.post('/api/resumes/analyze', {
        resumeId: selectedResume,
        jobId: selectedJob
      });
      setAnalysis(response.data);
      toast.success('Analysis completed successfully!');
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error(error.response?.data?.message || 'Analysis failed. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleDownloadReport = async () => {
    if (!selectedResume || !selectedJob) return;

    try {
      const response = await axios.get(`/api/analysis/report/${selectedResume}/${selectedJob}`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'ats-report.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      toast.error('Failed to download report');
    }
  };

  const handleCompareResumes = async () => {
    if (comparisonResumes.length < 2) {
      toast.error('Please select at least 2 resumes to compare');
      return;
    }

    if (!selectedJob) {
      toast.error('Please select a job to compare against');
      return;
    }

    try {
      const response = await axios.post('/api/analysis/compare', {
        jobId: selectedJob,
        resumeIds: comparisonResumes
      });
      setComparisonResults(response.data);
      toast.success('Comparison completed!');
    } catch (error) {
      toast.error('Comparison failed');
    }
  };

  const handleUploadSuccess = (newResume) => {
    setResumes([...resumes, newResume]);
    setSelectedResume(newResume._id);
    toast.success('Resume uploaded successfully!');
  };

  const currentResume = resumes.find(r => r._id === selectedResume);
  const currentJob = jobs.find(j => j._id === selectedJob);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Resume Analysis</h1>
          <p className="text-gray-600 mt-2">
            Upload and analyze your resumes against job descriptions using our AI-powered ATS system.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Upload and Selection */}
          <div className="lg:col-span-1 space-y-6">
            {/* Resume Upload */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Upload Resume
              </h3>
              <ResumeUpload onUploadSuccess={handleUploadSuccess} />
              
              {resumes.length > 0 && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700">
                    <strong>Uploaded:</strong> {resumes.length} resume(s)
                  </p>
                </div>
              )}
            </div>

            {/* Resume Selection */}
            {resumes.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4">Select Resume</h3>
                <select
                  value={selectedResume}
                  onChange={(e) => setSelectedResume(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Choose a resume</option>
                  {resumes.map((resume) => (
                    <option key={resume._id} value={resume._id}>
                      {resume.fileName}
                    </option>
                  ))}
                </select>
                {currentResume && (
                  <div className="mt-3 p-2 bg-gray-50 rounded text-sm">
                    <p><strong>Skills extracted:</strong> {currentResume.parsedData?.skills?.length || 0}</p>
                    <p><strong>Experience:</strong> {currentResume.parsedData?.experience?.length || 0} positions</p>
                  </div>
                )}
              </div>
            )}

            {/* Job Selection */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4">Select Job for Analysis</h3>
              
              {loadingJobs ? (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600 mx-auto"></div>
                  <p className="text-sm text-gray-500 mt-2">Loading jobs...</p>
                </div>
              ) : jobs.length === 0 ? (
                <div className="text-center py-4">
                  <AlertCircle className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">No jobs available for analysis.</p>
                  <p className="text-xs text-gray-500 mt-1">Please check back later or contact admin.</p>
                </div>
              ) : (
                <>
                  <select
                    value={selectedJob}
                    onChange={(e) => setSelectedJob(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3"
                  >
                    <option value="">Choose a job</option>
                    {jobs.map((job) => (
                      <option key={job._id} value={job._id}>
                        {job.title} - {job.company}
                      </option>
                    ))}
                  </select>

                  {currentJob && (
                    <div className="mt-3 p-3 bg-indigo-50 rounded-lg">
                      <h4 className="font-semibold text-indigo-900">{currentJob.title}</h4>
                      <p className="text-sm text-indigo-700">{currentJob.company}</p>
                      <p className="text-xs text-indigo-600 mt-1">
                        <strong>Skills required:</strong> {currentJob.skills.slice(0, 3).join(', ')}
                        {currentJob.skills.length > 3 && '...'}
                      </p>
                    </div>
                  )}

                  <button
                    onClick={handleAnalyze}
                    disabled={analyzing || !selectedResume || !selectedJob}
                    className="w-full mt-4 flex items-center justify-center px-4 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold"
                  >
                    <TrendingUp className="h-5 w-5 mr-2" />
                    {analyzing ? 'Analyzing...' : 'Analyze Resume Against Job'}
                  </button>

                  {(!selectedResume || !selectedJob) && (
                    <div className="mt-3 p-2 bg-yellow-50 rounded border border-yellow-200">
                      <p className="text-sm text-yellow-800 text-center">
                        {!selectedResume && !selectedJob 
                          ? 'Select both resume and job to analyze' 
                          : !selectedResume 
                            ? 'Select a resume to analyze' 
                            : 'Select a job to analyze against'
                        }
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Multi-Resume Comparison */}
            {resumes.length >= 2 && jobs.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4">Compare Multiple Resumes</h3>
                <p className="text-sm text-gray-600 mb-3">Select resumes to compare against the chosen job:</p>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {resumes.map((resume) => (
                    <label key={resume._id} className="flex items-center p-2 hover:bg-gray-50 rounded">
                      <input
                        type="checkbox"
                        checked={comparisonResumes.includes(resume._id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setComparisonResumes([...comparisonResumes, resume._id]);
                          } else {
                            setComparisonResumes(comparisonResumes.filter(id => id !== resume._id));
                          }
                        }}
                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="ml-2 text-sm text-gray-700 truncate">{resume.fileName}</span>
                    </label>
                  ))}
                </div>
                <button
                  onClick={handleCompareResumes}
                  disabled={comparisonResumes.length < 2 || !selectedJob}
                  className="w-full mt-4 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Compare Selected Resumes
                </button>
              </div>
            )}
          </div>

          {/* Right Column - Results */}
          <div className="lg:col-span-2 space-y-6">
            {/* ATS Analysis Results */}
            {analysis && currentJob && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">
                    ATS Analysis Results
                  </h2>
                  <button
                    onClick={handleDownloadReport}
                    className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF Report
                  </button>
                </div>
                <ATSResult 
                  analysis={analysis} 
                  job={currentJob}
                  onDownloadReport={handleDownloadReport}
                />
              </div>
            )}

            {/* Comparison Results */}
            {comparisonResults && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-4">Resume Comparison Results</h3>
                <div className="space-y-4">
                  {comparisonResults.map((result, index) => (
                    <div key={result.resumeId} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-semibold text-lg">{result.candidateName}</h4>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          result.score >= 80 ? 'bg-green-100 text-green-800' :
                          result.score >= 60 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          Score: {result.score}%
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p><strong>Matching Keywords:</strong> {result.matchingKeywords}</p>
                        <p><strong>Missing Keywords:</strong> {result.missingKeywords?.length || 0}</p>
                        {result.missingKeywords && result.missingKeywords.length > 0 && (
                          <div className="mt-2">
                            <p className="text-xs font-medium text-gray-500">Top missing keywords:</p>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {result.missingKeywords.slice(0, 5).map((keyword, idx) => (
                                <span key={idx} className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs">
                                  {keyword}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recommended Jobs */}
            {currentResume && jobs.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-4">Recommended Jobs for You</h3>
                <div className="space-y-4">
                  {jobs.slice(0, 3).map((job) => (
                    <JobCard 
                      key={job._id} 
                      job={job} 
                      showAnalyze={true}
                      userResumes={resumes}
                      onAnalyze={(analysisData) => {
                        setAnalysis(analysisData);
                        setSelectedJob(job._id);
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* No Analysis State */}
            {!analysis && !comparisonResults && (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <FileText className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">
                  {resumes.length === 0 ? 'Upload Your First Resume' : 'Ready for Analysis'}
                </h3>
                <p className="text-gray-500 mb-4">
                  {resumes.length === 0 
                    ? 'Upload a resume to get started with ATS analysis.' 
                    : 'Select a resume and job above to start your ATS analysis.'
                  }
                </p>
                {resumes.length === 0 && (
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg inline-block">
                    <p className="text-sm text-blue-700">
      <strong>How it works:</strong> Upload your resume → Select a job → Get ATS score and suggestions
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeAnalysis;