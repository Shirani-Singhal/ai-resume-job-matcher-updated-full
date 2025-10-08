import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { 
  BarChart3, 
  Upload, 
  Briefcase, 
  Target,
  Zap,
  Shield
} from 'lucide-react';

const Home = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: BarChart3,
      title: 'AI-Powered Analysis',
      description: 'Get detailed ATS score and insights using advanced AI algorithms.'
    },
    {
      icon: Upload,
      title: 'Resume Parsing',
      description: 'Automatically extract skills, experience, and education from your resume.'
    },
    {
      icon: Target,
      title: 'Keyword Optimization',
      description: 'Identify missing keywords and get suggestions for improvement.'
    },
    {
      icon: Briefcase,
      title: 'Job Matching',
      description: 'Find the perfect job matches based on your skills and experience.'
    },
    {
      icon: Zap,
      title: 'Instant Feedback',
      description: 'Get real-time analysis and recommendations for your resume.'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your data is encrypted and never shared with third parties.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">
            AI-Powered Resume Matching
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Get your resume ATS-ready with our intelligent analysis system. 
            Match with perfect job opportunities and boost your career.
          </p>
          <div className="space-x-4">
            {user ? (
              <Link
                to="/dashboard"
                className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link
                to="/login"
                className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
              >
                Get Started
              </Link>
            )}
            <Link
              to="/jobs"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-colors inline-block"
            >
              Browse Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Our ATS System?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We combine cutting-edge AI technology with recruitment expertise 
              to help you land your dream job.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-lg p-6 card-hover">
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      // In the Home component, update the CTA section:
<section className="py-16 bg-gray-900 text-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 className="text-3xl font-bold mb-4">
      Ready to Boost Your Career?
    </h2>
    <p className="text-lg mb-8 max-w-2xl mx-auto">
      Join thousands of job seekers and recruiters. Create your free account in seconds 
      and start your journey today.
    </p>
    {!user && (
      <div className="space-x-4">
        <Link
          to="/login"
          className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors inline-block"
        >
          Sign Up Free
        </Link>
        <Link
          to="/jobs"
          className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors inline-block"
        >
          Browse Jobs
        </Link>
      </div>
    )}
  </div>
</section>
    </div>
  );
};

export default Home;