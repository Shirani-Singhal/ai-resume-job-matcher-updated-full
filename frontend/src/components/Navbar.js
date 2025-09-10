import React, { useState, useEffect } from 'react';
import { FaUser, FaSignInAlt, FaSearch, FaBell, FaCog, FaMoon, FaSun, FaChevronDown } from 'react-icons/fa';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Handle dark mode
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    // Close menus when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isMobileMenuOpen && !event.target.closest('.mobile-menu-container')) {
                setIsMobileMenuOpen(false);
            }
            if (isUserMenuOpen && !event.target.closest('.user-menu-container')) {
                setIsUserMenuOpen(false);
            }
            if (isSearchOpen && !event.target.closest('.search-container')) {
                setIsSearchOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isMobileMenuOpen, isUserMenuOpen, isSearchOpen]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            console.log('Searching for:', searchQuery);
            // Implement search functionality
            setIsSearchOpen(false);
            setSearchQuery('');
        }
    };

    const navItems = [
        { id: 'domains', label: 'Job Domains' },
        { id: 'demo', label: 'Analyzer' },
        { id: 'features', label: 'Features' },
        { id: 'code', label: 'Technology' },
        { id: 'pricing', label: 'Pricing' },
    ];

    const userMenuItems = [
        { id: 'profile', label: 'Profile', icon: <FaUser className="mr-2" /> },
        { id: 'settings', label: 'Settings', icon: <FaCog className="mr-2" /> },
        { id: 'logout', label: 'Logout', icon: <FaSignInAlt className="mr-2" /> },
    ];

    // Mock user data
    const user = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        avatar: null
    };

    return (
        <>
            <header className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 dark:bg-gray-900/95 shadow-lg py-2 backdrop-blur-sm' : 'bg-transparent py-4'}`}>
                <div className="container mx-auto px-4">
                    <nav className="flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-200">
                                <span className="text-white text-xl font-bold">RA</span>
                            </div>
                            <span className="text-xl font-bold text-slate-800 dark:text-white">ResumeAI Pro</span>
                        </div>
                        
                        {/* Desktop Navigation */}
                        <ul className="hidden md:flex space-x-6 lg:space-x-8">
                            {navItems.map((item) => (
                                <li key={item.id}>
                                    <a 
                                        href={`#${item.id}`} 
                                        className="nav-link text-slate-700 dark:text-gray-300 font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors relative group py-2"
                                    >
                                        {item.label}
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                        
                        <div className="flex items-center space-x-4">
                            {/* Search Button */}
                            <div className="relative search-container">
                                <button 
                                    className="text-slate-700 dark:text-gray-300 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
                                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                                    aria-label="Open search"
                                >
                                    <FaSearch />
                                </button>
                                
                                {isSearchOpen && (
                                    <div className="absolute right-0 top-12 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl z-50 p-4 border border-gray-200 dark:border-gray-700">
                                        <form onSubmit={handleSearch} className="relative">
                                            <input
                                                type="text"
                                                placeholder="Search resources, jobs..."
                                                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                autoFocus
                                            />
                                            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                        </form>
                                    </div>
                                )}
                            </div>
                            
                            {/* Dark Mode Toggle */}
                            <button 
                                className="text-slate-700 dark:text-gray-300 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
                                onClick={() => setDarkMode(!darkMode)}
                                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                            >
                                {darkMode ? <FaSun /> : <FaMoon />}
                            </button>
                            
                            {/* User Menu */}
                            <div className="relative user-menu-container">
                                <button 
                                    className="flex items-center space-x-2 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
                                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                    aria-label="User menu"
                                >
                                    {user.avatar ? (
                                        <img 
                                            src={user.avatar} 
                                            alt={user.name} 
                                            className="w-8 h-8 rounded-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
                                            {user.name.charAt(0)}
                                        </div>
                                    )}
                                    <span className="hidden lg:block text-slate-700 dark:text-gray-300 text-sm">
                                        {user.name}
                                    </span>
                                    <FaChevronDown className={`text-slate-500 dark:text-gray-400 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                                </button>
                                
                                {isUserMenuOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl z-50 border border-gray-200 dark:border-gray-700">
                                        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                                            <p className="text-sm font-medium text-slate-800 dark:text-white">{user.name}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                                        </div>
                                        <div className="p-2">
                                            {userMenuItems.map(item => (
                                                <button
                                                    key={item.id}
                                                    className="w-full flex items-center px-4 py-2 text-sm text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                                                    onClick={() => setIsUserMenuOpen(false)}
                                                >
                                                    {item.icon}
                                                    {item.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                            
                            {/* CTA Button */}
                            <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-5 py-2.5 rounded-full font-semibold text-sm shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 hidden md:block">
                                Sign Up Free
                            </button>
                            
                            {/* Mobile Menu Button */}
                            <button 
                                className="md:hidden flex flex-col space-y-1.5 ml-2 p-2 rounded-md hover:bg-slate-100 dark:hover:bg-gray-800 focus:outline-none mobile-menu-container"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                aria-expanded={isMobileMenuOpen}
                                aria-label="Toggle mobile menu"
                            >
                                <span className={`w-6 h-0.5 bg-slate-800 dark:bg-white transition-all duration-300 ${isMobileMenuOpen ? 'transform rotate-45 translate-y-2' : ''}`}></span>
                                <span className={`w-6 h-0.5 bg-slate-800 dark:bg-white transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                                <span className={`w-6 h-0.5 bg-slate-800 dark:bg-white transition-all duration-300 ${isMobileMenuOpen ? 'transform -rotate-45 -translate-y-2' : ''}`}></span>
                            </button>
                        </div>
                    </nav>
                </div>
                
                {/* Mobile Search Bar */}
                {isSearchOpen && (
                    <div className="md:hidden p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 search-container">
                        <form onSubmit={handleSearch} className="relative">
                            <input
                                type="text"
                                placeholder="Search resources, jobs..."
                                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                autoFocus
                            />
                            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        </form>
                    </div>
                )}
            </header>
            
            {/* Mobile menu overlay */}
            {isMobileMenuOpen && (
                <div 
                    className="fixed inset-0 bg-black/20 z-40 md:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-hidden="true"
                ></div>
            )}
            
            {/* Mobile menu */}
            <div 
                className={`fixed top-16 inset-x-4 bg-white dark:bg-gray-800 shadow-xl rounded-lg z-50 transition-all duration-300 md:hidden mobile-menu-container ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}
                aria-hidden={!isMobileMenuOpen}
            >
                <div className="container mx-auto px-4 py-4">
                    <ul className="space-y-3">
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <a 
                                    href={`#${item.id}`} 
                                    className="block py-3 px-4 text-slate-700 dark:text-gray-300 font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-md hover:bg-slate-100 dark:hover:bg-gray-700"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="pt-4 border-t border-slate-200 dark:border-gray-700 mt-4">
                        <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-md font-semibold text-sm">
                            Sign Up Free
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;