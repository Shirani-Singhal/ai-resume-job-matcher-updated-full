import React, { useState } from 'react';
import { CheckCircle, XCircle, Download, Lightbulb, TrendingUp, BookOpen, Award, Clock, Star } from 'lucide-react';

const ATSResult = ({ analysis, job, onDownloadReport }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getScoreBorder = (score) => {
    if (score >= 80) return 'border-green-200';
    if (score >= 60) return 'border-yellow-200';
    return 'border-red-200';
  };

  const ScoreCard = ({ title, score, icon: Icon }) => (
    <div className="bg-white rounded-lg border p-4 text-center">
      <Icon className={`h-8 w-8 mx-auto mb-2 ${
        score >= 80 ? 'text-green-600' :
        score >= 60 ? 'text-yellow-600' : 'text-red-600'
      }`} />
      <div className="text-2xl font-bold text-gray-900">{score}%</div>
      <div className="text-sm text-gray-600">{title}</div>
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className={`border-2 rounded-t-lg p-6 text-center ${getScoreBorder(analysis.score)} bg-gradient-to-r from-blue-50 to-indigo-50`}>
        <div className="text-sm font-medium text-gray-600 mb-2">OVERALL ATS SCORE</div>
        <div className={`text-5xl font-bold ${getScoreColor(analysis.score)} px-6 py-4 rounded-full inline-block border-2`}>
          {analysis.score}/100
        </div>
        <div className="mt-3 text-lg font-medium text-gray-700">
          {analysis.score >= 80 && '🎉 Excellent! Strong match for this position'}
          {analysis.score >= 60 && analysis.score < 80 && '👍 Good match. Some improvements needed'}
          {analysis.score < 60 && '⚠️ Needs significant optimization'}
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b">
        <nav className="flex -mb-px">
          {[
            { id: 'overview', name: 'Overview', icon: TrendingUp },
            { id: 'skills', name: 'Skills Analysis', icon: BookOpen },
            { id: 'keywords', name: 'Keywords', icon: Lightbulb },
            { id: 'recommendations', name: 'Recommendations', icon: Award }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center py-4 px-6 border-b-2 font-medium text-sm flex-1 justify-center ${
                  activeTab === tab.id
                    ? 'border-indigo-500 text-indigo-600 bg-indigo-50'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4 mr-2" />
                {tab.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Category Scores */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Breakdown</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <ScoreCard title="Skills Match" score={analysis.categoryScores?.skills || 0} icon={BookOpen} />
                <ScoreCard title="Experience" score={analysis.categoryScores?.experience || 0} icon={Clock} />
                <ScoreCard title="Education" score={analysis.categoryScores?.education || 0} icon={Award} />
                <ScoreCard title="Keywords" score={analysis.categoryScores?.keywords || 0} icon={Lightbulb} />
                <ScoreCard title="Overall" score={analysis.score} icon={Star} />
              </div>
            </div>

            {/* Strengths & Improvements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Strengths
                </h3>
                <ul className="space-y-2">
                  {(analysis.detailedAnalysis?.strengths || []).map((strength, index) => (
                    <li key={index} className="flex items-start text-green-700">
                      <div className="flex-shrink-0 h-5 w-5 text-green-500 mt-0.5">✓</div>
                      <p className="ml-2">{strength}</p>
                    </li>
                  ))}
                  {(!analysis.detailedAnalysis?.strengths || analysis.detailedAnalysis.strengths.length === 0) && (
                    <li className="text-gray-500">No significant strengths identified</li>
                  )}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <XCircle className="h-5 w-5 text-red-500 mr-2" />
                  Areas for Improvement
                </h3>
                <ul className="space-y-2">
                  {(analysis.detailedAnalysis?.improvements || []).map((improvement, index) => (
                    <li key={index} className="flex items-start text-red-700">
                      <div className="flex-shrink-0 h-5 w-5 text-red-500 mt-0.5">•</div>
                      <p className="ml-2">{improvement}</p>
                    </li>
                  ))}
                  {(!analysis.detailedAnalysis?.improvements || analysis.detailedAnalysis.improvements.length === 0) && (
                    <li className="text-gray-500">No major improvements needed</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="space-y-6">
            {/* Skills Match */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Skills Analysis</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-green-700 mb-2 flex items-center">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Matching Skills ({analysis.detailedAnalysis?.matchingSkills?.length || 0})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(analysis.detailedAnalysis?.matchingSkills || []).map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-red-700 mb-2 flex items-center">
                    <XCircle className="h-4 w-4 mr-1" />
                    Missing Skills ({analysis.detailedAnalysis?.missingSkills?.length || 0})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(analysis.detailedAnalysis?.missingSkills || []).map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Skill Gap Analysis */}
            {analysis.detailedAnalysis?.skillGap && Object.keys(analysis.detailedAnalysis.skillGap).length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Skill Gap Analysis</h4>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    Consider developing these skills to improve your match:
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {Object.keys(analysis.detailedAnalysis.skillGap).map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'keywords' && (
          <div className="space-y-6">
            {/* Keyword Analysis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Keywords Found ({analysis.detailedAnalysis?.keywordAnalysis?.matching?.length || 0})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(analysis.detailedAnalysis?.keywordAnalysis?.matching || []).map((keyword, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <XCircle className="h-5 w-5 text-red-500 mr-2" />
                  Missing Keywords ({analysis.detailedAnalysis?.keywordAnalysis?.missing?.length || 0})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(analysis.detailedAnalysis?.keywordAnalysis?.missing || []).map((keyword, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">Keyword Optimization Tip</h4>
              <p className="text-sm text-blue-800">
                Add missing keywords naturally throughout your resume, especially in:
              </p>
              <ul className="text-sm text-blue-800 mt-1 list-disc list-inside">
                <li>Professional summary</li>
                <li>Skills section</li>
                <li>Job descriptions</li>
                <li>Project details</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'recommendations' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Personalized Recommendations</h3>
            
            {(analysis.detailedAnalysis?.recommendations || []).map((rec, index) => (
              <div key={index} className={`border-l-4 p-4 rounded ${
                rec.priority === 'High' ? 'border-red-500 bg-red-50' :
                rec.priority === 'Medium' ? 'border-yellow-500 bg-yellow-50' :
                'border-green-500 bg-green-50'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-900">{rec.category}</h4>
                    <p className="text-gray-700 mt-1">{rec.suggestion}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    rec.priority === 'High' ? 'bg-red-100 text-red-800' :
                    rec.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {rec.priority} Priority
                  </span>
                </div>
              </div>
            ))}

            {(!analysis.detailedAnalysis?.recommendations || analysis.detailedAnalysis.recommendations.length === 0) && (
              <div className="text-center py-8 text-gray-500">
                <Award className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p>No specific recommendations needed. Your resume is well-optimized!</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Download Report Button */}
      {job && onDownloadReport && (
        <div className="border-t p-4 bg-gray-50">
          <button
            onClick={onDownloadReport}
            className="flex items-center justify-center w-full px-4 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors font-semibold"
          >
            <Download className="h-5 w-5 mr-2" />
            Download Detailed ATS Report (PDF)
          </button>
        </div>
      )}
    </div>
  );
};

export default ATSResult;