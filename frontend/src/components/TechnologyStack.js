import React, { useState, useEffect } from 'react';
import { FaReact, FaNodeJs, FaPython, FaAws, FaDatabase, FaGitAlt, FaDocker, FaServer } from 'react-icons/fa';
import { SiTensorflow, SiPytorch, SiMongodb, SiPostgresql, SiKubernetes, SiJenkins, SiNginx } from 'react-icons/si';
import { motion } from 'framer-motion';

const TechnologyStack = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [isVisible, setIsVisible] = useState(false);

    const technologies = [
        {
            id: 1,
            name: 'React',
            description: 'Frontend library for building user interfaces',
            icon: <FaReact className="text-4xl" />,
            category: 'frontend',
            color: 'text-blue-500',
            bgColor: 'bg-blue-50',
            popularity: 95,
            usage: 'Primary UI framework'
        },
        {
            id: 2,
            name: 'Node.js',
            description: 'JavaScript runtime for server-side development',
            icon: <FaNodeJs className="text-4xl" />,
            category: 'backend',
            color: 'text-green-600',
            bgColor: 'bg-green-50',
            popularity: 90,
            usage: 'API server and backend services'
        },
        {
            id: 3,
            name: 'Python',
            description: 'Programming language for AI/ML and data processing',
            icon: <FaPython className="text-4xl" />,
            category: 'ai-ml',
            color: 'text-yellow-600',
            bgColor: 'bg-yellow-50',
            popularity: 92,
            usage: 'Data processing and machine learning'
        },
        {
            id: 4,
            name: 'TensorFlow',
            description: 'Open-source platform for machine learning',
            icon: <SiTensorflow className="text-4xl" />,
            category: 'ai-ml',
            color: 'text-orange-600',
            bgColor: 'bg-orange-50',
            popularity: 88,
            usage: 'Neural networks and deep learning'
        },
        {
            id: 5,
            name: 'PyTorch',
            description: 'Machine learning library for computer vision and NLP',
            icon: <SiPytorch className="text-4xl" />,
            category: 'ai-ml',
            color: 'text-red-600',
            bgColor: 'bg-red-50',
            popularity: 85,
            usage: 'Research and production ML models'
        },
        {
            id: 6,
            name: 'MongoDB',
            description: 'NoSQL database for flexible data storage',
            icon: <SiMongodb className="text-4xl" />,
            category: 'database',
            color: 'text-green-500',
            bgColor: 'bg-green-50',
            popularity: 82,
            usage: 'User data and document storage'
        },
        {
            id: 7,
            name: 'PostgreSQL',
            description: 'Advanced relational database system',
            icon: <SiPostgresql className="text-4xl" />,
            category: 'database',
            color: 'text-blue-600',
            bgColor: 'bg-blue-50',
            popularity: 80,
            usage: 'Structured data and transactions'
        },
        {
            id: 8,
            name: 'AWS',
            description: 'Cloud computing services and infrastructure',
            icon: <FaAws className="text-4xl" />,
            category: 'infrastructure',
            color: 'text-amber-600',
            bgColor: 'bg-amber-50',
            popularity: 93,
            usage: 'Cloud hosting and services'
        },
        {
            id: 9,
            name: 'Docker',
            description: 'Containerization platform for application deployment',
            icon: <FaDocker className="text-4xl" />,
            category: 'infrastructure',
            color: 'text-blue-500',
            bgColor: 'bg-blue-50',
            popularity: 87,
            usage: 'Containerized application deployment'
        },
        {
            id: 10,
            name: 'Kubernetes',
            description: 'Container orchestration system for scaling applications',
            icon: <SiKubernetes className="text-4xl" />,
            category: 'infrastructure',
            color: 'text-blue-600',
            bgColor: 'bg-blue-50',
            popularity: 84,
            usage: 'Container orchestration and management'
        },
        {
            id: 11,
            name: 'Git',
            description: 'Version control system for code management',
            icon: <FaGitAlt className="text-4xl" />,
            category: 'tools',
            color: 'text-orange-600',
            bgColor: 'bg-orange-50',
            popularity: 98,
            usage: 'Source code version control'
        },
        {
            id: 12,
            name: 'Jenkins',
            description: 'Automation server for CI/CD pipelines',
            icon: <SiJenkins className="text-4xl" />,
            category: 'tools',
            color: 'text-red-600',
            bgColor: 'bg-red-50',
            popularity: 79,
            usage: 'Continuous integration and deployment'
        }
    ];

    const categories = [
        { id: 'all', name: 'All Technologies' },
        { id: 'frontend', name: 'Frontend' },
        { id: 'backend', name: 'Backend' },
        { id: 'ai-ml', name: 'AI/ML' },
        { id: 'database', name: 'Database' },
        { id: 'infrastructure', name: 'Infrastructure' },
        { id: 'tools', name: 'Dev Tools' }
    ];

    const filteredTechnologies = activeCategory === 'all' 
        ? technologies 
        : technologies.filter(tech => tech.category === activeCategory);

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

        const section = document.getElementById('technology-stack');
        if (section) {
            observer.observe(section);
        }

        return () => {
            if (section) {
                observer.unobserve(section);
            }
        };
    }, []);

    return (
        <section id="technology-stack" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
            <div className="container mx-auto px-4">
                <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-4xl font-bold text-slate-800 mb-4">Technology Stack</h2>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        Our platform is built with cutting-edge technologies to deliver powerful resume analysis capabilities and exceptional user experiences.
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {categories.map(category => (
                        <button
                            key={category.id}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                activeCategory === category.id 
                                    ? 'bg-blue-600 text-white shadow-md' 
                                    : 'bg-white text-slate-700 hover:bg-slate-100 shadow-sm'
                            }`}
                            onClick={() => setActiveCategory(category.id)}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                {/* Technology Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredTechnologies.map((tech, index) => (
                        <motion.div
                            key={tech.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isVisible ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
                        >
                            <div className="p-6">
                                <div className={`w-16 h-16 rounded-xl ${tech.bgColor} flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                                    <div className={tech.color}>
                                        {tech.icon}
                                    </div>
                                </div>
                                
                                <h3 className="text-xl font-bold text-slate-800 text-center mb-2">{tech.name}</h3>
                                <p className="text-slate-600 text-center mb-4">{tech.description}</p>
                                
                                <div className="mb-4">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-sm text-slate-500">Usage</span>
                                        <span className="text-sm font-medium text-slate-700">{tech.usage}</span>
                                    </div>
                                    <div className="w-full bg-slate-200 rounded-full h-2">
                                        <div 
                                            className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" 
                                            style={{ width: `${tech.popularity}%` }}
                                        ></div>
                                    </div>
                                </div>
                                
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500">Popularity</span>
                                    <span className="font-semibold text-slate-800">{tech.popularity}%</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Architecture Overview */}
                <div className={`mt-20 bg-white rounded-2xl shadow-xl p-8 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">System Architecture</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <FaServer className="text-blue-600 text-2xl" />
                            </div>
                            <h4 className="text-lg font-semibold text-slate-800 mb-2">Frontend Layer</h4>
                            <p className="text-slate-600">
                                React-based UI with responsive design, real-time updates, and interactive visualizations.
                            </p>
                        </div>
                        
                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <FaNodeJs className="text-green-600 text-2xl" />
                            </div>
                            <h4 className="text-lg font-semibold text-slate-800 mb-2">Backend Layer</h4>
                            <p className="text-slate-600">
                                Node.js API server with Python integration for AI/ML processing and data analysis.
                            </p>
                        </div>
                        
                        <div className="text-center">
                            <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <FaDatabase className="text-purple-600 text-2xl" />
                            </div>
                            <h4 className="text-lg font-semibold text-slate-800 mb-2">Data Layer</h4>
                            <p className="text-slate-600">
                                Hybrid database architecture with MongoDB for documents and PostgreSQL for structured data.
                            </p>
                        </div>
                    </div>
                    
                    <div className="mt-8 p-6 bg-slate-50 rounded-xl">
                        <h4 className="text-lg font-semibold text-slate-800 mb-4">Deployment & Infrastructure</h4>
                        <p className="text-slate-600">
                            Our platform is deployed on AWS using Docker containers orchestrated by Kubernetes. 
                            We use Jenkins for CI/CD pipelines and NGINX as a reverse proxy for optimized performance.
                        </p>
                    </div>
                </div>

                {/* CTA Section */}
                <div className={`mt-20 text-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h3 className="text-2xl font-semibold text-slate-800 mb-6">Ready to experience our technology?</h3>
                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                        Try It Now
                    </button>
                </div>
            </div>
        </section>
    );
};

export default TechnologyStack;