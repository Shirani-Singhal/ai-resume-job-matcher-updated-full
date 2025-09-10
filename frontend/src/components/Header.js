import React, { useState, useEffect, useCallback } from 'react';
import { FaUser, FaSignOutAlt, FaBell, FaCog, FaSearch, FaMoon, FaSun, FaTimes } from 'react-icons/fa';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [darkMode, setDarkMode] = useState(false);
    const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
    const [notifications, setNotifications] = useState([
        { id: 1, text: 'Your resume analysis is complete', time: '2 min ago', read: false },
        { id: 2, text: 'New job matches available', time: '1 hour ago', read: false },
        { id: 3, text: 'Profile strength increased to 85%', time: '5 hours ago', read: true }
    ]);

    // Sign Up Form State
    const [signUpData, setSignUpData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'job_seeker'
    });
    const [signUpErrors, setSignUpErrors] = useState({});
    const [isSignUpLoading, setIsSignUpLoading] = useState(false);

    // Throttle scroll handler for better performance
    const handleScroll = useCallback(() => {
        setIsScrolled(window.scrollY > 10);
    }, []);

    useEffect(() => {
        // Throttled scroll event listener
        let ticking = false;
        const throttledScrollHandler = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', throttledScrollHandler);
        return () => window.removeEventListener('scroll', throttledScrollHandler);
    }, [handleScroll]);

    // Close menus when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isMobileMenuOpen && !event.target.closest('.mobile-menu-container')) {
                setIsMobileMenuOpen(false);
            }
            if (isUserMenuOpen && !event.target.closest('.user-menu-container')) {
                setIsUserMenuOpen(false);
            }
            if (isNotificationsOpen && !event.target.closest('.notifications-container')) {
                setIsNotificationsOpen(false);
            }
            if (isSearchOpen && !event.target.closest('.search-container')) {
                setIsSearchOpen(false);
            }
            if (isSignUpModalOpen && !event.target.closest('.signup-modal-container')) {
                setIsSignUpModalOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isMobileMenuOpen, isUserMenuOpen, isNotificationsOpen, isSearchOpen, isSignUpModalOpen]);

    // Prevent body scroll when mobile menu or modal is open
    useEffect(() => {
        if (isMobileMenuOpen || isSignUpModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen, isSignUpModalOpen]);

    // Toggle dark mode
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    // Handle search
    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            console.log('Searching for:', searchQuery);
            // Implement search functionality here
            setIsSearchOpen(false);
            setSearchQuery('');
        }
    };

    // Mark notification as read
    const markNotificationAsRead = (id) => {
        setNotifications(notifications.map(notification => 
            notification.id === id ? { ...notification, read: true } : notification
        ));
    };

    // Clear all notifications
    const clearAllNotifications = () => {
        setNotifications([]);
    };

    // Handle sign up form changes
    const handleSignUpChange = (e) => {
        const { name, value } = e.target;
        setSignUpData({
            ...signUpData,
            [name]: value
        });
        
        // Clear error when user starts typing
        if (signUpErrors[name]) {
            setSignUpErrors({
                ...signUpErrors,
                [name]: ''
            });
        }
    };

    // Validate sign up form
    const validateSignUpForm = () => {
        const newErrors = {};
        
        if (!signUpData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        
        if (!signUpData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(signUpData.email)) {
            newErrors.email = 'Email is invalid';
        }
        
        if (!signUpData.password) {
            newErrors.password = 'Password is required';
        } else if (signUpData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        
        if (signUpData.password !== signUpData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        
        return newErrors;
    };

    // Handle sign up form submission
    const handleSignUpSubmit = async (e) => {
        e.preventDefault();
        
        const formErrors = validateSignUpForm();
        if (Object.keys(formErrors).length > 0) {
            setSignUpErrors(formErrors);
            return;
        }
        
        setIsSignUpLoading(true);
        
        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: signUpData.name,
                    email: signUpData.email,
                    password: signUpData.password,
                    role: signUpData.role
                }),
            });
            
            const data = await response.json();
            
            if (response.ok) {
                // Registration successful
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify({
                    id: data._id,
                    name: data.name,
                    email: data.email,
                    role: data.role
                }));
                
                // Close modal and reset form
                setIsSignUpModalOpen(false);
                setSignUpData({
                    name: '',
                    email: '',
                    password: '',
                    confirmPassword: '',
                    role: 'job_seeker'
                });
                
                // Redirect based on role
                if (data.role === 'employer') {
                    // Navigate to employer dashboard
                    console.log('Redirect to employer dashboard');
                } else {
                    // Navigate to job seeker dashboard
                    console.log('Redirect to job seeker dashboard');
                }
            } else {
                setSignUpErrors({ general: data.message });
            }
        } catch (error) {
            setSignUpErrors({ general: 'An error occurred. Please try again.' });
        } finally {
            setIsSignUpLoading(false);
        }
    };

    // Navigation items data
    const navItems = [
        { id: 'domains', label: 'Job Domains' },
        { id: 'demo', label: 'Analyzer' },
        { id: 'features', label: 'Features' },
        { id: 'code', label: 'Technology' },
    ];

    // User menu items
    const userMenuItems = [
        { id: 'profile', label: 'Profile', icon: <FaUser className="mr-2" /> },
        { id: 'settings', label: 'Settings', icon: <FaCog className="mr-2" /> },
        { id: 'logout', label: 'Logout', icon: <FaSignOutAlt className="mr-2" /> },
    ];

    // Mock user data (replace with actual authentication)
    const user = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        avatar: null
    };

    return (
        <>
            <header className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 dark:bg-gray-900/95 shadow-lg py-2 backdrop-blur-sm' : 'bg-transparent py-4'}`}>
                <div className="container mx-auto px-4">
                    <nav className="flex justify-between items-center" aria-label="Main navigation">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-indigo-700 to-blue-600 flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                                <span className="text-white text-xl font-bold">RA</span>
                            </div>
                            <span className="text-xl font-bold text-slate-800 dark:text-white">ResumeAI Pro</span>
                        </div>
                        
                        {/* Search Bar - Desktop */}
                        <div className="hidden md:flex flex-1 max-w-md mx-8">
                            <div className="relative w-full search-container">
                                <form onSubmit={handleSearch} className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search resources, jobs..."
                                        className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-white"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                </form>
                            </div>
                        </div>
                        
                        <ul className="hidden md:flex space-x-8">
                            {navItems.map((item) => (
                                <li key={item.id}>
                                    <a 
                                        href={`#${item.id}`} 
                                        className="nav-link text-slate-700 dark:text-gray-300 font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors relative group py-2"
                                        aria-label={`Navigate to ${item.label} section`}
                                    >
                                        {item.label}
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                        
                        <div className="flex items-center space-x-4">
                            {/* Search Button - Mobile */}
                            <button 
                                className="md:hidden text-slate-700 dark:text-gray-300 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                                aria-label="Open search"
                            >
                                <FaSearch />
                            </button>
                            
                            {/* Dark Mode Toggle */}
                            <button 
                                className="text-slate-700 dark:text-gray-300 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
                                onClick={() => setDarkMode(!darkMode)}
                                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                            >
                                {darkMode ? <FaSun /> : <FaMoon />}
                            </button>
                            
                            {/* Notifications */}
                            <div className="relative notifications-container">
                                <button 
                                    className="text-slate-700 dark:text-gray-300 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors relative"
                                    onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                                    aria-label="View notifications"
                                >
                                    <FaBell />
                                    {notifications.filter(n => !n.read).length > 0 && (
                                        <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                                            {notifications.filter(n => !n.read).length}
                                        </span>
                                    )}
                                </button>
                                
                                {isNotificationsOpen && (
                                    <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl z-50 border border-gray-200 dark:border-gray-700">
                                        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                                            <h3 className="font-semibold text-slate-800 dark:text-white">Notifications</h3>
                                            <button 
                                                className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
                                                onClick={clearAllNotifications}
                                            >
                                                Clear All
                                            </button>
                                        </div>
                                        <div className="max-h-96 overflow-y-auto">
                                            {notifications.length > 0 ? (
                                                notifications.map(notification => (
                                                    <div 
                                                        key={notification.id} 
                                                        className={`p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer ${notification.read ? 'opacity-70' : 'bg-blue-50 dark:bg-blue-900/20'}`}
                                                        onClick={() => markNotificationAsRead(notification.id)}
                                                    >
                                                        <p className="text-sm text-slate-800 dark:text-white">{notification.text}</p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{notification.time}</p>
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                                                    No notifications
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                            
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
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 flex items-center justify-center text-white text-sm font-semibold">
                                            {user.name.charAt(0)}
                                        </div>
                                    )}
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
                                                    onClick={() => {
                                                        setIsUserMenuOpen(false);
                                                        if (item.id === 'logout') {
                                                            // Handle logout
                                                            console.log('Logout clicked');
                                                        }
                                                    }}
                                                >
                                                    {item.icon}
                                                    {item.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                            
                            <button 
                                className="cta-button bg-gradient-to-r from-indigo-600 to-blue-500 text-white px-6 py-2.5 rounded-full font-semibold text-sm shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 hover:from-indigo-700 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 hidden md:block"
                                onClick={() => setIsSignUpModalOpen(true)}
                                aria-label="Sign up for a free account"
                            >
                                Sign Up Free
                            </button>
                            
                            <button 
                                className="md:hidden flex flex-col space-y-1.5 ml-4 p-2 rounded-md hover:bg-slate-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 mobile-menu-container"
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
                                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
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
                                    className="block py-3 px-4 text-slate-700 dark:text-gray-300 font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors rounded-md hover:bg-slate-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    aria-label={`Navigate to ${item.label} section`}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                        <li className="pt-3 border-t border-slate-200 dark:border-gray-700">
                            <button 
                                className="w-full py-3 px-4 text-center text-slate-700 dark:text-gray-300 font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors rounded-md hover:bg-slate-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                onClick={() => setIsSignUpModalOpen(true)}
                                aria-label="Sign up for a free account"
                            >
                                Sign Up Free
                            </button>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Sign Up Modal */}
            {isSignUpModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="signup-modal-container bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md overflow-hidden">
                        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
                            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Create Your Account</h2>
                            <button 
                                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                                onClick={() => setIsSignUpModalOpen(false)}
                                aria-label="Close sign up modal"
                            >
                                <FaTimes />
                            </button>
                        </div>
                        
                        <div className="p-6">
                            {signUpErrors.general && (
                                <div className="mb-4 p-3 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-md">
                                    {signUpErrors.general}
                                </div>
                            )}
                            
                            <form onSubmit={handleSignUpSubmit}>
                                <div className="mb-4">
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-1">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={signUpData.name}
                                        onChange={handleSignUpChange}
                                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white ${
                                            signUpErrors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                        }`}
                                        placeholder="Enter your full name"
                                    />
                                    {signUpErrors.name && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{signUpErrors.name}</p>
                                    )}
                                </div>
                                
                                <div className="mb-4">
                                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-1">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={signUpData.email}
                                        onChange={handleSignUpChange}
                                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white ${
                                            signUpErrors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                        }`}
                                        placeholder="Enter your email"
                                    />
                                    {signUpErrors.email && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{signUpErrors.email}</p>
                                    )}
                                </div>
                                
                                <div className="mb-4">
                                    <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-1">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        value={signUpData.password}
                                        onChange={handleSignUpChange}
                                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white ${
                                            signUpErrors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                        }`}
                                        placeholder="Create a password"
                                    />
                                    {signUpErrors.password && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{signUpErrors.password}</p>
                                    )}
                                </div>
                                
                                <div className="mb-4">
                                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-1">
                                        Confirm Password
                                    </label>
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={signUpData.confirmPassword}
                                        onChange={handleSignUpChange}
                                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white ${
                                            signUpErrors.confirmPassword ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                        }`}
                                        placeholder="Confirm your password"
                                    />
                                    {signUpErrors.confirmPassword && (
                                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{signUpErrors.confirmPassword}</p>
                                    )}
                                </div>
                                
                                <div className="mb-6">
                                    <label htmlFor="role" className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-1">
                                        I am a
                                    </label>
                                    <select
                                        id="role"
                                        name="role"
                                        value={signUpData.role}
                                        onChange={handleSignUpChange}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                    >
                                        <option value="job_seeker">Job Seeker</option>
                                        <option value="employer">Employer</option>
                                    </select>
                                </div>
                                
                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-indigo-600 to-blue-500 text-white py-2.5 rounded-md font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:from-indigo-700 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                    disabled={isSignUpLoading}
                                >
                                    {isSignUpLoading ? 'Creating Account...' : 'Create Account'}
                                </button>
                            </form>
                            
                            <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
                                By creating an account, you agree to our{' '}
                                <a href="#" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                                    Terms of Service
                                </a>{' '}
                                and{' '}
                                <a href="#" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                                    Privacy Policy
                                </a>
                                .
                            </div>
                            
                            <div className="mt-4 text-center">
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Already have an account?{' '}
                                    <button 
                                        className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
                                        onClick={() => {
                                            setIsSignUpModalOpen(false);
                                            // You can add logic to open login modal here
                                        }}
                                    >
                                        Sign in
                                    </button>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Header;