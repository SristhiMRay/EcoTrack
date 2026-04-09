import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Home,
  MapPin,
  Compass,
  LayoutDashboard,
  User,
  LogOut,
  Bell,
  Moon,
  Sun,
  ChevronDown,
  Search,
  Settings,
  Leaf,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ModernNavBar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(window.matchMedia('(prefers-color-scheme: dark)').matches);
  const [notifications, setNotifications] = useState(5);
  const [searchActive, setSearchActive] = useState(false);
  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchActive(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Find Bin', path: '/find-bin', icon: MapPin },
    { label: 'Nearest', path: '/nearest-bin', icon: Compass },
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 400, damping: 40 },
    },
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-xl ${
      darkMode
        ? 'bg-gradient-to-r from-slate-900/95 via-slate-800/95 to-slate-900/95 border-b border-slate-700/40 shadow-2xl shadow-slate-900/50'
        : 'bg-gradient-to-r from-white/98 via-emerald-50/98 to-white/98 border-b border-emerald-200/50 shadow-lg shadow-emerald-500/10'
    }`}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 flex-shrink-0"
          >
            <div className={`p-2.5 rounded-2xl ${
              darkMode
                ? 'bg-gradient-to-br from-emerald-600 to-teal-600 shadow-lg shadow-emerald-600/30'
                : 'bg-gradient-to-br from-emerald-500 to-teal-500 shadow-md shadow-emerald-400/40'
            }`}>
              <Leaf size={24} className="text-white" strokeWidth={2.5} />
            </div>
            <div className="hidden sm:block">
              <h1 className={`text-xl font-black tracking-tight ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                EcoTrack
              </h1>
              <p className={`text-xs font-semibold tracking-widest ${
                darkMode ? 'text-emerald-400/70' : 'text-emerald-600/70'
              }`}>
                GREEN LIVING
              </p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="hidden lg:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <motion.div key={item.path} variants={itemVariants}>
                  <Link
                    to={item.path}
                    className={`px-4 py-2.5 rounded-xl flex items-center gap-2.5 font-semibold text-sm transition-all duration-300 backdrop-blur-sm ${
                      active
                        ? darkMode
                          ? 'bg-emerald-600/40 text-emerald-300 shadow-lg shadow-emerald-600/30 border border-emerald-500/50'
                          : 'bg-emerald-100/80 text-emerald-700 shadow-md shadow-emerald-300/40 border border-emerald-300/60'
                        : darkMode
                        ? 'text-slate-300 hover:bg-slate-700/40 hover:text-emerald-400 border border-transparent hover:border-emerald-500/30'
                        : 'text-gray-700 hover:bg-emerald-50/60 hover:text-emerald-600 border border-transparent hover:border-emerald-300/40'
                    }`}
                  >
                    <Icon size={20} strokeWidth={2.2} />
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Search Bar - Desktop */}
          <motion.div
            ref={searchRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="hidden md:flex items-center"
          >
            <div className={`relative group px-4 py-2.5 rounded-xl transition-all duration-300 backdrop-blur-sm border ${
              searchActive
                ? darkMode
                  ? 'bg-slate-700/40 border-emerald-500/50 shadow-lg shadow-emerald-600/20'
                  : 'bg-white/50 border-emerald-400/50 shadow-md shadow-emerald-300/20'
                : darkMode
                ? 'bg-slate-700/20 border-slate-700/30 hover:border-emerald-500/30'
                : 'bg-white/30 border-emerald-200/30 hover:border-emerald-300/40'
            }`}>
              <div className="flex items-center gap-2">
                <Search size={18} className={`${
                  searchActive
                    ? darkMode ? 'text-emerald-400' : 'text-emerald-600'
                    : darkMode ? 'text-slate-400' : 'text-gray-500'
                } transition-colors`} strokeWidth={2.2} />
                <input
                  type="text"
                  onFocus={() => setSearchActive(true)}
                  placeholder="Search locations..."
                  className={`bg-transparent outline-none text-sm font-medium w-32 placeholder-opacity-70 ${
                    darkMode 
                      ? 'text-slate-200 placeholder-slate-500'
                      : 'text-gray-700 placeholder-gray-500'
                  }`}
                />
              </div>
            </div>
          </motion.div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Notification Bell */}
            <motion.button
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`relative p-2.5 rounded-xl transition-all duration-300 backdrop-blur-sm border ${
                darkMode
                  ? 'hover:bg-slate-700/40 text-slate-300 hover:text-emerald-400 hover:shadow-lg hover:shadow-emerald-600/20 border-slate-700/30 hover:border-emerald-500/40'
                  : 'hover:bg-white/40 text-gray-600 hover:text-emerald-600 hover:shadow-md hover:shadow-emerald-300/30 border-white/30 hover:border-emerald-300/40'
              }`}
            >
              <Bell size={21} strokeWidth={2.2} />
              {notifications > 0 && (
                <motion.span
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className={`absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                    darkMode
                      ? 'bg-gradient-to-br from-red-500 to-orange-500 shadow-lg shadow-red-500/50'
                      : 'bg-gradient-to-br from-red-500 to-orange-500 shadow-md shadow-red-400/40'
                  }`}
                >
                  {notifications}
                </motion.span>
              )}
            </motion.button>

            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleDarkMode}
              className={`p-2.5 rounded-xl transition-all duration-300 backdrop-blur-sm border ${
                darkMode
                  ? 'hover:bg-slate-700/40 text-slate-300 hover:text-yellow-400 hover:shadow-lg hover:shadow-yellow-600/20 border-slate-700/30 hover:border-yellow-500/40'
                  : 'hover:bg-white/40 text-gray-600 hover:text-yellow-600 hover:shadow-md hover:shadow-yellow-300/30 border-white/30 hover:border-yellow-300/40'
              }`}
            >
              <motion.div
                animate={{ rotate: darkMode ? 0 : 180 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              >
                {darkMode ? <Sun size={21} strokeWidth={2.2} /> : <Moon size={21} strokeWidth={2.2} />}
              </motion.div>
            </motion.button>

            {/* Auth Section */}
            {isAuthenticated ? (
              <div className="relative" ref={dropdownRef}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={`hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-xl transition-all duration-300 backdrop-blur-sm border ${
                    dropdownOpen
                      ? darkMode
                        ? 'bg-emerald-600/30 shadow-lg shadow-emerald-600/20 border-emerald-500/50'
                        : 'bg-emerald-100/60 shadow-md shadow-emerald-300/30 border-emerald-300/60'
                      : darkMode
                      ? 'hover:bg-slate-700/40 text-slate-300 border-slate-700/30 hover:border-emerald-500/30'
                      : 'hover:bg-white/40 text-gray-700 border-white/30 hover:border-emerald-300/40'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm text-white ${
                    darkMode
                      ? 'bg-gradient-to-br from-emerald-600 to-teal-600 shadow-md shadow-emerald-600/30'
                      : 'bg-gradient-to-br from-emerald-500 to-teal-500 shadow-sm shadow-emerald-400/40'
                  }`}>
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div className="text-left hidden md:block">
                    <p className={`text-xs font-bold ${darkMode ? 'text-slate-100' : 'text-gray-900'}`}>
                      {user?.name || 'User'}
                    </p>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                      Account
                    </p>
                  </div>
                  <motion.div
                    animate={{ rotate: dropdownOpen ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  >
                    <ChevronDown size={18} strokeWidth={2.5} />
                  </motion.div>
                </motion.button>

                {/* User Dropdown Menu */}
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.15, type: 'spring', stiffness: 300, damping: 25 }}
                      className={`absolute right-0 mt-3 w-56 rounded-2xl shadow-2xl z-50 border backdrop-blur-xl ${
                        darkMode
                          ? 'bg-slate-800/95 border-slate-700/50 shadow-slate-900/50'
                          : 'bg-white/95 border-emerald-200/30 shadow-emerald-500/15'
                      }`}
                    >
                      {/* Header */}
                      <div className={`px-5 py-4 border-b ${darkMode ? 'border-slate-700/50' : 'border-emerald-100/40'}`}>
                        <p className={`text-xs font-bold tracking-widest uppercase ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                          Profile Menu
                        </p>
                      </div>

                      {/* Menu Items */}
                      <div className="p-3 space-y-2">
                        <motion.button
                          whileHover={{ x: 6 }}
                          onClick={() => {
                            navigate('/profile');
                            setDropdownOpen(false);
                          }}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                            darkMode
                              ? 'text-slate-200 hover:bg-slate-700/40 hover:text-emerald-300'
                              : 'text-gray-700 hover:bg-emerald-50/60 hover:text-emerald-600'
                          }`}
                        >
                          <User size={18} strokeWidth={2.2} />
                          <span className="font-semibold text-sm">My Profile</span>
                        </motion.button>

                        <motion.button
                          whileHover={{ x: 6 }}
                          onClick={() => setDropdownOpen(false)}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                            darkMode
                              ? 'text-slate-200 hover:bg-slate-700/40 hover:text-emerald-300'
                              : 'text-gray-700 hover:bg-emerald-50/60 hover:text-emerald-600'
                          }`}
                        >
                          <Settings size={18} strokeWidth={2.2} />
                          <span className="font-semibold text-sm">Settings</span>
                        </motion.button>

                        <div className={`h-px my-2 mx-2 ${darkMode ? 'bg-slate-700/50' : 'bg-gray-200/50'}`} />

                        <motion.button
                          whileHover={{ x: 6 }}
                          onClick={handleLogout}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                            darkMode
                              ? 'text-red-400 hover:bg-red-600/20 hover:text-red-300'
                              : 'text-red-600 hover:bg-red-50/60 hover:text-red-700'
                          }`}
                        >
                          <LogOut size={18} strokeWidth={2.2} />
                          <span className="font-semibold text-sm">Logout</span>
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Mobile Profile Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    navigate('/profile');
                    setMobileMenuOpen(false);
                  }}
                  className={`sm:hidden p-2.5 rounded-xl transition-all duration-300 backdrop-blur-sm border ${
                    darkMode
                      ? 'hover:bg-slate-700/40 text-slate-300 hover:text-emerald-400 hover:shadow-lg hover:shadow-emerald-600/20 border-slate-700/30 hover:border-emerald-500/40'
                      : 'hover:bg-white/40 text-gray-600 hover:text-emerald-600 hover:shadow-md hover:shadow-emerald-300/30 border-white/30 hover:border-emerald-300/40'
                  }`}
                >
                  <User size={20} strokeWidth={2.2} />
                </motion.button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/login"
                    className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 backdrop-blur-sm border ${
                      darkMode
                        ? 'text-emerald-300 hover:bg-emerald-600/20 hover:shadow-lg hover:shadow-emerald-600/20 border-emerald-500/30 hover:border-emerald-500/50'
                        : 'text-emerald-600 hover:bg-emerald-100/60 hover:shadow-md hover:shadow-emerald-300/30 border-emerald-300/40 hover:border-emerald-400/50'
                    }`}
                  >
                    Login
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/signup"
                    className={`px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all duration-300 backdrop-blur-sm shadow-lg ${
                      darkMode
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-emerald-600/30 hover:shadow-emerald-600/50'
                        : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-emerald-500/30 hover:shadow-emerald-500/50'
                    }`}
                  >
                    Sign Up
                  </Link>
                </motion.div>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2.5 rounded-xl transition-all duration-300 backdrop-blur-sm border ${
                mobileMenuOpen
                  ? darkMode
                    ? 'bg-slate-700/40 text-emerald-400 border-emerald-500/40 shadow-lg shadow-emerald-600/20'
                    : 'bg-white/40 text-emerald-600 border-emerald-300/40 shadow-md shadow-emerald-300/30'
                  : darkMode
                  ? 'hover:bg-slate-700/40 text-slate-300 hover:text-emerald-400 border-slate-700/30'
                  : 'hover:bg-white/40 text-gray-600 hover:text-emerald-600 border-white/30'
              }`}
            >
              <motion.div
                animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              >
                {mobileMenuOpen ? <X size={24} strokeWidth={2.2} /> : <Menu size={24} strokeWidth={2.2} />}
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, type: 'spring', stiffness: 300, damping: 30 }}
              className={`lg:hidden border-t ${darkMode ? 'border-slate-700/40' : 'border-emerald-200/40'} backdrop-blur-sm overflow-hidden`}
            >
              <div className="px-4 py-5 space-y-2">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                    >
                      <Link
                        to={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300 backdrop-blur-sm ${
                          active
                            ? darkMode
                              ? 'bg-emerald-600/30 text-emerald-300 shadow-md shadow-emerald-600/20 border border-emerald-500/30'
                              : 'bg-emerald-100/70 text-emerald-700 shadow-sm shadow-emerald-300/30 border border-emerald-300/40'
                            : darkMode
                            ? 'text-slate-300 hover:bg-slate-700/40 hover:text-emerald-400 border border-transparent hover:border-emerald-500/30'
                            : 'text-gray-700 hover:bg-emerald-50/70 hover:text-emerald-600 border border-transparent hover:border-emerald-300/30'
                        }`}
                      >
                        <Icon size={20} strokeWidth={2.2} />
                        {item.label}
                      </Link>
                    </motion.div>
                  );
                })}

                {/* Mobile Divider */}
                <div className={`h-0.5 my-4 rounded-full mx-2 ${
                  darkMode
                    ? 'bg-gradient-to-r from-slate-700/50 via-emerald-600/30 to-slate-700/50'
                    : 'bg-gradient-to-r from-gray-200 via-emerald-300/40 to-gray-200'
                }`}></div>

                {/* Mobile Theme Toggle */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleDarkMode}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300 backdrop-blur-sm border ${
                    darkMode
                      ? 'bg-slate-700/40 text-slate-300 hover:bg-slate-700/60 hover:text-yellow-300 shadow-md shadow-slate-900/30 border-slate-700/30'
                      : 'bg-gray-100/70 text-gray-700 hover:bg-yellow-50/70 hover:text-yellow-600 shadow-sm shadow-gray-200/50 border-gray-200/40'
                  }`}
                >
                  {darkMode ? <Sun size={20} strokeWidth={2.2} /> : <Moon size={20} strokeWidth={2.2} />}
                  {darkMode ? 'Light Mode' : 'Dark Mode'}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
