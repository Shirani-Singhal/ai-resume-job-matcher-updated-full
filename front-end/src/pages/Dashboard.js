import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { 
  BarChart3, 
  Upload, 
  Briefcase, 
  TrendingUp,
  FileText,
  Users
} from 'lucide-react';
import ResumeUpload from '../components/ResumeUpload';
import JobCard from '../components/JobCard';
import { useAuth } from '../hooks/useAuth';

const Dashboard = () => {
  const { user } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [resumesRes, jobsRes] = await Promise.all([
        axios.get('/api/resumes'),
        axios.get('/api/jobs')
      ]);

      setResumes(resumesRes.data);
      setJobs(jobsRes.data);

      // Get recommendations if user has resumes
      if (resumesRes.data.length > 0) {
        const recRes = await axios.get(`/api/analysis/recommendations/${resumesRes.data[0]._id}`);
        setRecommendations(recRes.data.recommendations || []);
      }
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadSuccess = (newResume) => {
    setResumes([...resumes, newResume]);
    toast.success('Resume uploaded successfully!');
  };

  const StatsCard = ({ icon: Icon, title, value, description, color = 'indigo' }) => (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center">
        <div className={`p-3 rounded-lg bg-${color}-100`}>
          <Icon className={`h-6 w-6 text-${color}-600`} />
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900">{value}</p>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's your ATS dashboard and resume analysis overview.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            icon={FileText}
            title="Resumes"
            value={resumes.length}
            description="Total uploaded"
            color="blue"
          />
          <StatsCard
            icon={Briefcase}
            title="Jobs Available"
            value={jobs.length}
            description="Active listings"
            color="green"
          />
          <StatsCard
            icon={TrendingUp}
            title="Best Score"
            value={resumes.length > 0 ? '85%' : 'N/A'}
            description="Highest ATS match"
            color="purple"
          />
          <StatsCard
            icon={Users}
            title="Recommendations"
            value={recommendations.length}
            description="Job matches"
            color="orange"
          />
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              {[
                { id: 'overview', name: 'Overview', icon: BarChart3 },
                { id: 'upload', name: 'Upload Resume', icon: Upload },
                { id: 'recommendations', name: 'Job Recommendations', icon: TrendingUp },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center py-4 px-6 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-indigo-500 text-indigo-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-2" />
                    {tab.name}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Recent Resumes</h3>
                {resumes.length > 0 ? (
                  <div className="space-y-4">
                    {resumes.slice(0, 3).map((resume) => (
                      <div key={resume._id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center">
                          <FileText className="h-8 w-8 text-gray-400 mr-3" />
                          <div>
                            <p className="font-medium">{resume.fileName}</p>
                            <p className="text-sm text-gray-500">
                              {resume.parsedData.skills.length} skills extracted
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">
                            Uploaded {new Date(resume.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">
                    No resumes uploaded yet. Upload your first resume to get started!
                  </p>
                )}
              </div>
            )}

            {activeTab === 'upload' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Upload New Resume</h3>
                <ResumeUpload onUploadSuccess={handleUploadSuccess} />
              </div>
            )}

            {activeTab === 'recommendations' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Recommended Jobs</h3>
                {recommendations.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {recommendations.map((rec) => {
                      const job = jobs.find(j => j._id === rec.jobId);
                      return job ? (
                        <JobCard 
                          key={job._id} 
                          job={job} 
                          showAnalyze={true}
                          userResumes={resumes}
                        />
                      ) : null;
                    })}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">
                    {resumes.length === 0 
                      ? 'Upload a resume to get job recommendations'
                      : 'No recommendations available yet'
                    }
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Recent Jobs */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Job Listings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.slice(0, 6).map((job) => (
              <JobCard 
                key={job._id} 
                job={job} 
                userResumes={resumes}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;