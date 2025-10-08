import React, { useState, useRef } from 'react';
import './ResumeAnalyzer.css';

const ResumeAnalyzer = () => {
  const [uploadedResumes, setUploadedResumes] = useState([
    { 
      name: 'ShiraniSinghaiResume (1).pdf', 
      skills: 11, 
      experience: 0,
      id: 'resume1'
    }
  ]);
  const [selectedResume, setSelectedResume] = useState('');
  const [selectedJob, setSelectedJob] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const jobs = [
    {
      id: 1,
      title: 'Frontend React Developer - Google India',
      displayTitle: 'Frontend React Developer',
      company: 'Google India',
      location: 'Hyderabad, Telangana',
      salary: '₹12.0 - 20.0 LPA',
      experience: '2-5 years',
      education: 'B.Tech/B.E.',
      applyBy: '30/10/2025',
      skills: ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Redux', 'Git', 'REST API'],
      requiredSkills: ['React', 'JavaScript', 'TypeScript', 'HTML5'],
      description: 'We are looking for a skilled Frontend Developer with strong React experience to join our development team. You will be responsible for developing user interface components and implementing them following well-known React workflows.',
      type: 'IT & Software • Full-time'
    },
    {
      id: 2,
      title: 'Full Stack Developer (MERN)',
      displayTitle: 'Full Stack Developer (MERN)',
      company: 'Amazon Development Centre',
      location: 'Bangalore, Karnataka',
      salary: '₹10.0 - 18.0 LPA',
      experience: '2-5 years',
      education: 'B.Tech/B.E.',
      applyBy: '30/10/2025',
      skills: ['Node.js', 'React', 'MongoDB', 'Express.js', 'JavaScript', 'AWS', 'REST API', 'Git'],
      requiredSkills: ['Node.js', 'React', 'MongoDB', 'Express.js'],
      description: 'Join Amazon\'s development team as a Full Stack Developer. Work on scalable web applications using the MERN stack. You\'ll be involved in all aspects of development from design to deployment.',
      type: 'IT & Software • Full-time'
    }
  ];

  // File handling functions
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setError('');
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file) => {
    // Validate file type
    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      setError('Invalid file type. Please upload PDF, DOC, or DOCX files.');
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      setError('File size too large. Maximum size is 5MB.');
      return;
    }

    const newResume = {
      id: `resume_${Date.now()}`,
      name: file.name,
      skills: Math.floor(Math.random() * 15) + 1,
      experience: Math.floor(Math.random() * 5),
      file: file
    };

    setUploadedResumes(prev => [...prev, newResume]);
    setSelectedResume(newResume.id);
    setError('');
  };

  const simulateAnalysis = (resumeId, jobId) => {
    const resume = uploadedResumes.find(r => r.id === resumeId);
    const job = jobs.find(j => j.id === jobId);

    if (!resume || !job) {
      throw new Error('Resume or job not found');
    }

    // Simulate skill matching algorithm
    const matchedSkills = job.requiredSkills.filter(skill => 
      Math.random() > 0.3 // Simulate 70% match rate
    );

    const matchPercentage = Math.round((matchedSkills.length / job.requiredSkills.length) * 100);
    
    return {
      success: true,
      matchPercentage,
      matchedSkills,
      missingSkills: job.requiredSkills.filter(skill => !matchedSkills.includes(skill)),
      resume: resume.name,
      job: job.title,
      recommendation: matchPercentage >= 70 ? 'Strong Match' : 
                     matchPercentage >= 50 ? 'Moderate Match' : 'Weak Match'
    };
  };

  const handleAnalyze = async () => {
    if (!selectedResume || !selectedJob) {
      setError('Please select both a resume and a job for analysis');
      return;
    }

    setLoading(true);
    setError('');
    setAnalysisResult(null);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const result = simulateAnalysis(selectedResume, parseInt(selectedJob));
      
      if (result.success) {
        setAnalysisResult(result);
      } else {
        throw new Error('Analysis failed - please try again');
      }
    } catch (err) {
      setError(err.message || 'Analysis failed. Please check your selections and try again.');
      console.error('Analysis error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getSelectedResumeName = () => {
    const resume = uploadedResumes.find(r => r.id === selectedResume);
    return resume ? resume.name : '';
  };

  const getSelectedJobName = () => {
    const job = jobs.find(j => j.id === parseInt(selectedJob));
    return job ? job.title : '';
  };

  return (
    <div className="resume-analyzer">
      <div className="upload-section">
        <h3>Upload your resume</h3>
        <div 
          className={`upload-area ${dragActive ? 'drag-active' : ''} ${error ? 'error' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input 
            ref={fileInputRef}
            type="file" 
            id="file-upload" 
            accept=".pdf,.doc,.docx" 
            onChange={handleFileSelect}
            style={{ display: 'none' }}
          />
          <label htmlFor="file-upload" className="upload-label">
            <div className="upload-content">
              <p>Drag and drop your resume here, or click to select</p>
              <p className="file-types">Supports PDF, DOC, DOCX (Max 5MB)</p>
            </div>
          </label>
        </div>
        {error && <div className="error-message">{error}</div>}
        <p className="uploaded-count">Uploaded: {uploadedResumes.length} resume(s)</p>
      </div>

      <div className="selection-section">
        <div className="select-group">
          <label>Select Resume</label>
          <select 
            value={selectedResume} 
            onChange={(e) => {
              setSelectedResume(e.target.value);
              setError('');
            }}
          >
            <option value="">Choose a resume</option>
            {uploadedResumes.map((resume) => (
              <option key={resume.id} value={resume.id}>
                {resume.name} (Skills: {resume.skills}, Experience: {resume.experience} positions)
              </option>
            ))}
          </select>
        </div>

        <div className="select-group">
          <label>Select Job for Analysis</label>
          <select 
            value={selectedJob} 
            onChange={(e) => {
              setSelectedJob(e.target.value);
              setError('');
            }}
          >
            <option value="">Choose a job</option>
            {jobs.map(job => (
              <option key={job.id} value={job.id}>{job.title}</option>
            ))}
          </select>
        </div>

        <button 
          className={`analyze-btn ${loading ? 'loading' : ''}`} 
          onClick={handleAnalyze}
          disabled={loading || !selectedResume || !selectedJob}
        >
          {loading ? 'Analyzing...' : 'Analyze Resume Against Job'}
        </button>

        {selectedResume && selectedJob && (
          <div className="selected-items">
            <p><strong>Selected:</strong> {getSelectedResumeName()} → {getSelectedJobName()}</p>
          </div>
        )}
      </div>

      {/* Analysis Results */}
      {analysisResult && (
        <div className="analysis-results">
          <h3>Analysis Results</h3>
          <div className={`result-card ${analysisResult.recommendation.toLowerCase().replace(' ', '-')}`}>
            <div className="result-header">
              <h4>Match Score: {analysisResult.matchPercentage}%</h4>
              <span className="recommendation">{analysisResult.recommendation}</span>
            </div>
            <div className="result-details">
              <div className="skills-match">
                <h5>Matched Skills:</h5>
                <div className="skills-list">
                  {analysisResult.matchedSkills.map((skill, index) => (
                    <span key={index} className="skill-tag matched">{skill}</span>
                  ))}
                </div>
              </div>
              {analysisResult.missingSkills.length > 0 && (
                <div className="skills-missing">
                  <h5>Missing Skills:</h5>
                  <div className="skills-list">
                    {analysisResult.missingSkills.map((skill, index) => (
                      <span key={index} className="skill-tag missing">{skill}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Jobs Display */}
      <div className="jobs-section">
        <h3>Available Jobs</h3>
        {jobs.map(job => (
          <div key={job.id} className="job-card">
            <div className="job-header">
              <div>
                <h4>{job.displayTitle}</h4>
                <span className="company">{job.company}</span>
              </div>
              <span className="salary-badge">{job.salary}</span>
            </div>
            
            <div className="job-meta">
              <span className="location">📍 {job.location}</span>
              <span className="experience">⏳ {job.experience}</span>
              <span className="education">🎓 {job.education}</span>
              <span className="apply-by">📅 Apply by {job.applyBy}</span>
            </div>

            <div className="skills-section">
              <strong>Key Skills</strong>
              <div className="skills-list">
                {job.skills.slice(0, 4).map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
                {job.skills.length > 4 && (
                  <span className="skill-tag more">+{job.skills.length - 4} more</span>
                )}
              </div>
            </div>

            <div className="job-description">
              <p>{job.description}</p>
              <button className="read-more">Read more</button>
            </div>

            <div className="job-footer">
              <span className="job-type">{job.type}</span>
              <div className="action-buttons">
                <button className="apply-btn">On app</button>
                <button 
                  className="analyze-single-btn"
                  onClick={() => {
                    setSelectedJob(job.id.toString());
                    setTimeout(handleAnalyze, 100);
                  }}
                >
                  Analyze
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResumeAnalyzer;