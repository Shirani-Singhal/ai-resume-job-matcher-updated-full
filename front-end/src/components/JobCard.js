import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { 
  Building, 
  MapPin, 
  DollarSign, 
  Clock, 
  BookOpen,
  TrendingUp,
  Users,
  GraduationCap,
  Calendar,
  Zap
} from 'lucide-react';

const JobCard = ({ job, showAnalyze = false, onAnalyze, userResumes = [], showApply = true }) => {
  const [applying, setApplying] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedResume, setSelectedResume] = useState('');
  const [showFullDescription, setShowFullDescription] = useState(false);

  const handleApply = async () => {
    if (userResumes.length === 0) {
      toast.error('Please upload a resume first');
      return;
    }

    setApplying(true);
    try {
      // First analyze the resume
      const analysisResponse = await axios.post('/api/resumes/analyze', {
        resumeId: userResumes[0]._id,
        jobId: job._id
      });

      // Then apply to job with the score
      await axios.post(`/api/jobs/${job._id}/apply`, {
        resumeId: userResumes[0]._id,
        score: analysisResponse.data.score
      });

      toast.success('Application submitted successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Application failed');
    } finally {
      setApplying(false);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedResume) {
      toast.error('Please select a resume to analyze');
      return;
    }

    setAnalyzing(true);
    try {
      const response = await axios.post('/api/resumes/analyze', {
        resumeId: selectedResume,
        jobId: job._id
      });
      
      if (onAnalyze) {
        onAnalyze(response.data);
      }
      toast.success('Analysis completed!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Analysis failed');
    } finally {
      setAnalyzing(false);
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'IT & Software': 'bg-blue-100 text-blue-800 border-blue-200',
      'Engineering': 'bg-green-100 text-green-800 border-green-200',
      'Marketing': 'bg-purple-100 text-purple-800 border-purple-200',
      'Sales': 'bg-orange-100 text-orange-800 border-orange-200',
      'Finance': 'bg-emerald-100 text-emerald-800 border-emerald-200',
      'HR': 'bg-pink-100 text-pink-800 border-pink-200',
      'Management': 'bg-indigo-100 text-indigo-800 border-indigo-200',
      'Design': 'bg-rose-100 text-rose-800 border-rose-200',
      'Content Writing': 'bg-amber-100 text-amber-800 border-amber-200',
      'Data Science': 'bg-cyan-100 text-cyan-800 border-cyan-200',
      'Healthcare': 'bg-red-100 text-red-800 border-red-200',
      'Education': 'bg-lime-100 text-lime-800 border-lime-200',
      'Customer Service': 'bg-violet-100 text-violet-800 border-violet-200',
      'Operations': 'bg-teal-100 text-teal-800 border-teal-200',
      'Other': 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return colors[category] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getEmploymentTypeColor = (type) => {
    const colors = {
      'Full-time': 'bg-green-100 text-green-800 border-green-200',
      'Part-time': 'bg-blue-100 text-blue-800 border-blue-200',
      'Contract': 'bg-orange-100 text-orange-800 border-orange-200',
      'Internship': 'bg-purple-100 text-purple-800 border-purple-200',
      'Remote': 'bg-cyan-100 text-cyan-800 border-cyan-200',
      'Freelance': 'bg-pink-100 text-pink-800 border-pink-200'
    };
    return colors[type] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const formatSalary = (salary) => {
    if (!salary || !salary.min) return 'Not disclosed';
    const minLPA = salary.min / 100000;
    const maxLPA = salary.max / 100000;
    const currency = salary.currency === 'USD' ? '$' : '₹';
    
    if (salary.currency === 'USD') {
      return `${currency}${(salary.min / 1000).toFixed(0)}k - ${(salary.max / 1000).toFixed(0)}k`;
    }
    
    return `${currency}${minLPA.toFixed(1)} - ${maxLPA.toFixed(1)} LPA`;
  };

  const isDeadlineNear = () => {
    if (!job.deadline) return false;
    const deadline = new Date(job.deadline);
    const now = new Date();
    const daysUntilDeadline = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));
    return daysUntilDeadline <= 7;
  };

  const toggleDescription = () => {
    setShowFullDescription(!showFullDescription);
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const posted = new Date(date);
    const diffInHours = Math.floor((now - posted) / (1000 * 60 * 60));
    
    if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else if (diffInHours < 168) {
      return `${Math.floor(diffInHours / 24)}d ago`;
    } else {
      return posted.toLocaleDateString();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-100 hover:border-gray-200">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 hover:text-indigo-600 cursor-pointer line-clamp-2">
            {job.title}
          </h3>
          <div className="flex items-center mt-1 text-gray-600">
            <Building className="h-4 w-4 mr-1 flex-shrink-0" />
            <span className="font-medium truncate">{job.company}</span>
          </div>
        </div>
        <div className="flex flex-col items-end space-y-2 ml-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(job.category)}`}>
            {job.category}
          </span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getEmploymentTypeColor(job.employmentType)}`}>
            {job.employmentType}
          </span>
        </div>
      </div>

      {/* Job Details Grid */}
      <div className="grid grid-cols-1 gap-2 mb-4">
        <div className="flex items-center text-gray-600 text-sm">
          <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
          <span className="truncate">{job.location}</span>
        </div>
        
        <div className="flex items-center text-gray-600 text-sm">
          <DollarSign className="h-4 w-4 mr-2 flex-shrink-0" />
          <span className="font-medium text-green-600">{formatSalary(job.salary)}</span>
        </div>

        <div className="flex items-center text-gray-600 text-sm">
          <Users className="h-4 w-4 mr-2 flex-shrink-0" />
          <span>{job.experienceLevel}</span>
        </div>

        <div className="flex items-center text-gray-600 text-sm">
          <GraduationCap className="h-4 w-4 mr-2 flex-shrink-0" />
          <span className="truncate">{job.education}</span>
        </div>

        {job.deadline && (
          <div className="flex items-center text-gray-600 text-sm">
            <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
            <span className={isDeadlineNear() ? 'text-red-600 font-medium' : ''}>
              Apply by {new Date(job.deadline).toLocaleDateString()}
              {isDeadlineNear() && ' 🔥'}
            </span>
          </div>
        )}
      </div>

      {/* Skills */}
      <div className="mb-4">
        <h4 className="font-medium text-gray-900 mb-2 flex items-center text-sm">
          <BookOpen className="h-4 w-4 mr-1" />
          Key Skills
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {job.skills.slice(0, 4).map((skill, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs border border-gray-200"
            >
              {skill}
            </span>
          ))}
          {job.skills.length > 4 && (
            <span className="px-2 py-1 bg-gray-50 text-gray-500 rounded-md text-xs border border-gray-200">
              +{job.skills.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Description */}
      <div className="mb-4">
        <p className={`text-gray-600 text-sm ${showFullDescription ? '' : 'line-clamp-2'}`}>
          {showFullDescription ? job.description : job.description.substring(0, 120)}
          {job.description.length > 120 && !showFullDescription && '...'}
        </p>
        {job.description.length > 120 && (
          <button
            onClick={toggleDescription}
            className="text-indigo-600 hover:text-indigo-700 text-sm font-medium mt-1"
          >
            {showFullDescription ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div className="flex items-center text-xs text-gray-500">
          <Clock className="h-3 w-3 mr-1" />
          {getTimeAgo(job.createdAt)}
          {job.vacancy > 1 && (
            <span className="ml-2 px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded text-xs">
              {job.vacancy} positions
            </span>
          )}
        </div>

        <div className="flex space-x-2">
          {showAnalyze && userResumes.length > 0 && (
            <>
              <select
                value={selectedResume}
                onChange={(e) => setSelectedResume(e.target.value)}
                className="px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 min-w-32"
              >
                <option value="">Select Resume</option>
                {userResumes.map((resume) => (
                  <option key={resume._id} value={resume._id}>
                    {resume.fileName.length > 20 
                      ? `${resume.fileName.substring(0, 20)}...` 
                      : resume.fileName
                    }
                  </option>
                ))}
              </select>
              <button
                onClick={handleAnalyze}
                disabled={analyzing || !selectedResume}
                className="flex items-center px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-xs font-medium"
              >
                <TrendingUp className="h-3 w-3 mr-1" />
                {analyzing ? '...' : 'Analyze'}
              </button>
            </>
          )}
          
          {showApply && !showAnalyze && (
            <button
              onClick={handleApply}
              disabled={applying}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium shadow-sm"
            >
              <Zap className="h-4 w-4 mr-1" />
              {applying ? 'Applying...' : 'Quick Apply'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobCard;