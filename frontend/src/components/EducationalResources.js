import React, { useState } from 'react';

const EducationalResources = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const resources = [
        {
            id: 1,
            title: 'How to Write a Great Resume',
            link: 'https://example.com/how-to-write-resume',
            category: 'resume',
            description: 'Learn the essential elements of a professional resume that gets noticed by recruiters.',
            level: 'Beginner',
            duration: '10 min read',
            featured: true
        },
        {
            id: 2,
            title: 'Top 10 Resume Tips for 2023',
            link: 'https://example.com/top-10-resume-tips',
            category: 'resume',
            description: 'Stay ahead with these modern resume tips that align with current hiring trends.',
            level: 'Intermediate',
            duration: '15 min read',
            featured: true
        },
        {
            id: 3,
            title: 'Interview Preparation Essentials',
            link: 'https://example.com/interview-preparation',
            category: 'interview',
            description: 'Master the art of interviewing with our comprehensive preparation guide.',
            level: 'All Levels',
            duration: '20 min read'
        },
        {
            id: 4,
            title: 'Tailoring Your Resume for Specific Roles',
            link: 'https://example.com/tailoring-resume',
            category: 'resume',
            description: 'Customize your resume to stand out for specific job applications.',
            level: 'Advanced',
            duration: '12 min read'
        },
        {
            id: 5,
            title: 'Cover Letters That Get Noticed',
            link: 'https://example.com/cover-letters',
            category: 'application',
            description: 'Write compelling cover letters that complement your resume.',
            level: 'Intermediate',
            duration: '8 min read'
        },
        {
            id: 6,
            title: 'Networking Strategies for Job Seekers',
            link: 'https://example.com/networking',
            category: 'career',
            description: 'Build professional connections that can advance your career.',
            level: 'All Levels',
            duration: '18 min read'
        },
        {
            id: 7,
            title: 'Negotiating Your Job Offer',
            link: 'https://example.com/negotiation',
            category: 'career',
            description: 'Get the compensation you deserve with effective negotiation techniques.',
            level: 'Advanced',
            duration: '14 min read'
        },
        {
            id: 8,
            title: 'Building a Personal Brand',
            link: 'https://example.com/personal-brand',
            category: 'career',
            description: 'Create a strong personal brand that attracts opportunities.',
            level: 'Intermediate',
            duration: '16 min read'
        }
    ];

    const categories = [
        { id: 'all', name: 'All Resources' },
        { id: 'resume', name: 'Resume Tips' },
        { id: 'interview', name: 'Interview Prep' },
        { id: 'application', name: 'Job Applications' },
        { id: 'career', name: 'Career Development' }
    ];

    const filteredResources = resources.filter(resource => {
        const matchesCategory = activeCategory === 'all' || resource.category === activeCategory;
        const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             resource.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-slate-800 mb-4">Educational Resources</h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Expert-curated content to help you build a standout resume and advance your career
                    </p>
                </div>

                {/* Search and Filter Section */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <div className="w-full md:w-1/3">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search resources..."
                                className="w-full px-4 py-3 pl-10 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <svg 
                                className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" 
                                xmlns="http://www.w3.org/2000/svg" 
                                viewBox="0 0 20 20" 
                                fill="currentColor"
                            >
                                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                            </svg>
                        </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-2">
                        {categories.map(category => (
                            <button
                                key={category.id}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === category.id ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-100'}`}
                                onClick={() => setActiveCategory(category.id)}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Resources Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredResources.map(resource => (
                        <div 
                            key={resource.id} 
                            className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 ${resource.featured ? 'border-l-4 border-blue-500' : ''}`}
                        >
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                        {resource.category.charAt(0).toUpperCase() + resource.category.slice(1)}
                                    </span>
                                    {resource.featured && (
                                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                                            Featured
                                        </span>
                                    )}
                                </div>
                                
                                <h3 className="text-xl font-semibold text-slate-800 mb-3">{resource.title}</h3>
                                <p className="text-slate-600 mb-4">{resource.description}</p>
                                
                                <div className="flex justify-between items-center mb-4 text-sm text-slate-500">
                                    <span className="flex items-center">
                                        <svg className="w-4 h-4 mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                        </svg>
                                        {resource.duration}
                                    </span>
                                    <span className="flex items-center">
                                        <svg className="w-4 h-4 mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                                            <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                                        </svg>
                                        {resource.level}
                                    </span>
                                </div>
                                
                                <a
                                    href={resource.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors"
                                >
                                    Read Article
                                    <svg className="w-4 h-4 ml-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredResources.length === 0 && (
                    <div className="text-center py-12">
                        <svg className="w-16 h-16 mx-auto text-slate-300 mb-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        <h3 className="text-xl font-medium text-slate-700 mb-2">No resources found</h3>
                        <p className="text-slate-500">Try adjusting your search or filter criteria</p>
                    </div>
                )}

                {/* Newsletter Subscription */}
                <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-center text-white">
                    <h3 className="text-2xl font-bold mb-4">Stay Updated with Career Tips</h3>
                    <p className="mb-6 max-w-2xl mx-auto opacity-90">
                        Subscribe to our newsletter and get the latest resume tips, interview strategies, and career advice delivered to your inbox.
                    </p>
                    <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-2">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-grow px-4 py-3 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-white"
                        />
                        <button className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg hover:bg-blue-50 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EducationalResources;