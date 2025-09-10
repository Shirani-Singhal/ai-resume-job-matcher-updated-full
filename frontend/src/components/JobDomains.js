import React, { useState, useEffect } from 'react';
import { FaGraduationCap, FaDatabase, FaChartBar, FaRobot, FaChevronRight, FaSearch } from 'react-icons/fa';

const JobDomains = () => {
    const [activeDomain, setActiveDomain] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [isVisible, setIsVisible] = useState(false);
    const [filteredDomains, setFilteredDomains] = useState([]);

    const domains = [
        {
            id: 1,
            name: 'MBA Programs',
            description: 'Curriculum-focused resumes that align with business school expectations and leadership qualities.',
            icon: <FaGraduationCap className="text-3xl" />,
            color: 'from-blue-500 to-cyan-500',
            bgColor: 'bg-blue-50',
            features: ['Leadership highlighting', 'Business acumen', 'Strategic thinking', 'Case studies'],
            popularity: 92,
            avgSalary: '$125,000'
        },
        {
            id: 2,
            name: 'Data Engineering',
            description: 'Highlighting technical skills, data pipeline experience, and big data technologies.',
            icon: <FaDatabase className="text-3xl" />,
            color: 'from-purple-500 to-pink-500',
            bgColor: 'bg-purple-50',
            features: ['ETL processes', 'Big data technologies', 'Data modeling', 'Cloud platforms'],
            popularity: 88,
            avgSalary: '$135,000'
        },
        {
            id: 3,
            name: 'Data Analysis',
            description: 'Showcasing analytical skills, statistical knowledge, and data visualization expertise.',
            icon: <FaChartBar className="text-3xl" />,
            color: 'from-green-500 to-teal-500',
            bgColor: 'bg-green-50',
            features: ['Statistical analysis', 'Data visualization', 'SQL proficiency', 'Business insights'],
            popularity: 85,
            avgSalary: '$95,000'
        },
        {
            id: 4,
            name: 'AI/ML Roles',
            description: 'Focusing on AI-related projects, machine learning algorithms, and technical implementations.',
            icon: <FaRobot className="text-3xl" />,
            color: 'from-amber-500 to-orange-500',
            bgColor: 'bg-amber-50',
            features: ['Machine learning', 'Deep learning', 'NLP/CV projects', 'Model deployment'],
            popularity: 96,
            avgSalary: '$145,000'
        },
        {
            id: 5,
            name: 'Software Development',
            description: 'Emphasizing coding skills, project experience, and software development methodologies.',
            icon: <FaDatabase className="text-3xl" />,
            color: 'from-indigo-500 to-blue-500',
            bgColor: 'bg-indigo-50',
            features: ['Programming languages', 'Development frameworks', 'Code repositories', 'Agile methodology'],
            popularity: 90,
            avgSalary: '$115,000'
        },
        {
            id: 6,
            name: 'Product Management',
            description: 'Demonstrating product strategy, user research, and cross-functional leadership skills.',
            icon: <FaChartBar className="text-3xl" />,
            color: 'from-red-500 to-rose-500',
            bgColor: 'bg-red-50',
            features: ['Product strategy', 'User research', 'Roadmap planning', 'Stakeholder management'],
            popularity: 87,
            avgSalary: '$130,000'
        },
        {
            id: 7,
            name: 'UX/UI Design',
            description: 'Showcasing design thinking, user research, and interface design capabilities.',
            icon: <FaGraduationCap className="text-3xl" />,
            color: 'from-pink-500 to-rose-500',
            bgColor: 'bg-pink-50',
            features: ['User research', 'Wireframing', 'Prototyping', 'Design systems'],
            popularity: 83,
            avgSalary: '$105,000'
        },
        {
            id: 8,
            name: 'Cloud Architecture',
            description: 'Highlighting cloud infrastructure, system design, and DevOps practices.',
            icon: <FaRobot className="text-3xl" />,
            color: 'from-cyan-500 to-blue-500',
            bgColor: 'bg-cyan-50',
            features: ['Cloud platforms', 'System design', 'Infrastructure as code', 'DevOps practices'],
            popularity: 91,
            avgSalary: '$140,000'
        }
    ];

    // Filter domains based on search query
    useEffect(() => {
        if (searchQuery) {
            const filtered = domains.filter(domain => 
                domain.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                domain.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                domain.features.some(feature => 
                    feature.toLowerCase().includes(searchQuery.toLowerCase())
                )
            );
            setFilteredDomains(filtered);
        } else {
            setFilteredDomains(domains);
        }
    }, [searchQuery]);

    // Intersection Observer for animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        const section = document.getElementById('job-domains');
        if (section) {
            observer.observe(section);
        }

        return () => {
            if (section) {
                observer.unobserve(section);
            }
        };
    }, []);

    // Auto-rotate featured domains
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveDomain((prev) => (prev + 1) % 4); // Rotate through first 4 domains
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section id="job-domains" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
            <div className="container mx-auto px-4">
                <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Explore Career Paths</h2>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        Discover tailored resume optimization for your specific career goals and industry requirements.
                    </p>
                </div>

                {/* Search and Filter */}
                <div className="max-w-md mx-auto mb-12 relative">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search career paths..."
                            className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                    {searchQuery && (
                        <p className="text-sm text-gray-500 mt-2 text-center">
                            Showing {filteredDomains.length} of {domains.length} career paths
                        </p>
                    )}
                </div>

                {/* Featured Domains (Top Row) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {domains.slice(0, 4).map((domain, index) => (
                        <div
                            key={domain.id}
                            className={`rounded-2xl p-6 transition-all duration-500 cursor-pointer ${domain.bgColor} ${activeDomain === index ? 'ring-2 ring-offset-2 ring-blue-500 transform scale-105 shadow-lg' : 'shadow-md hover:shadow-lg'}`}
                            onClick={() => setActiveDomain(index)}
                            onMouseEnter={() => setActiveDomain(index)}
                        >
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${domain.color} flex items-center justify-center text-white mb-4 mx-auto`}>
                                {domain.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-center text-slate-800 mb-2">{domain.name}</h3>
                            <p className="text-slate-600 text-sm text-center">{domain.description}</p>
                            <div className={`mt-4 text-xs font-medium text-slate-500 transition-all duration-300 ${activeDomain === index ? 'opacity-100' : 'opacity-0 h-0'}`}>
                                {domain.popularity}% match rate
                            </div>
                        </div>
                    ))}
                </div>

                {/* All Domains Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredDomains.map((domain) => (
                        <div
                            key={domain.id}
                            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
                        >
                            <div className={`h-2 bg-gradient-to-r ${domain.color}`}></div>
                            <div className="p-6">
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${domain.color} flex items-center justify-center text-white mb-4`}>
                                    {domain.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-slate-800 mb-2">{domain.name}</h3>
                                <p className="text-slate-600 text-sm mb-4">{domain.description}</p>
                                
                                <div className="mb-4">
                                    <h4 className="text-sm font-medium text-slate-700 mb-2">Key Focus Areas:</h4>
                                    <ul className="space-y-1">
                                        {domain.features.map((feature, index) => (
                                            <li key={index} className="flex items-center text-xs text-slate-500">
                                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                
                                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                                    <div>
                                        <div className="text-xs text-slate-500">Avg. Salary</div>
                                        <div className="text-sm font-semibold text-slate-800">{domain.avgSalary}</div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-500">Match Rate</div>
                                        <div className="text-sm font-semibold text-slate-800">{domain.popularity}%</div>
                                    </div>
                                </div>
                                
                                <button className="w-full mt-4 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600">
                                    Optimize for this path
                                    <FaChevronRight className="ml-1 text-xs" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredDomains.length === 0 && (
                    <div className="text-center py-12">
                        <div className="w-24 h-24 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <FaSearch className="text-3xl text-slate-400" />
                        </div>
                        <h3 className="text-xl font-medium text-slate-700 mb-2">No career paths found</h3>
                        <p className="text-slate-500">Try a different search term or browse all categories</p>
                        <button 
                            className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
                            onClick={() => setSearchQuery('')}
                        >
                            Clear search
                        </button>
                    </div>
                )}

                {/* CTA Section */}
                <div className={`mt-20 text-center transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h3 className="text-2xl font-semibold text-slate-800 mb-6">Ready to optimize your resume?</h3>
                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                        Analyze Your Resume Now
                    </button>
                    <p className="text-slate-500 mt-4 text-sm">Get personalized recommendations for your target role</p>
                </div>
            </div>
        </section>
    );
};

export default JobDomains;