import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Bell, Moon, Sun, Menu, X } from 'lucide-react';

export default function PageHeader({ 
  title = 'Smart Disposal', 
  location = 'Campus Location',
  notificationCount = 3,
  darkMode = false,
  onThemeToggle = () => {},
  onMenuClick = () => {} 
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Icon animation variants
  const iconVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.1 },
    tap: { scale: 0.95 }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: 'easeOut'
      }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, delay: 0.1 }
    }
  };

  const iconGroupVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, delay: 0.2 }
    }
  };

  return (
    <>
      {/* Main Header */}
      <motion.header
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={`
          sticky top-0 z-40 w-full backdrop-blur-xl
          ${darkMode 
            ? 'bg-slate-900/70 border-slate-700/50' 
            : 'bg-white/70 border-slate-200/50'
          }
          border-b border-opacity-30 shadow-lg
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            
            {/* Left Section - Location */}
            <motion.div
              variants={titleVariants}
              className="flex items-center gap-2 min-w-0"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              >
                <MapPin 
                  size={24} 
                  className={`
                    flex-shrink-0
                    ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}
                  `}
                />
              </motion.div>
              <div className="hidden sm:block truncate">
                <p className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Location
                </p>
                <p className={`text-sm font-semibold truncate ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {location}
                </p>
              </div>
            </motion.div>

            {/* Center Section - Title */}
            <motion.div
              variants={titleVariants}
              className="flex-1 text-center px-4"
            >
              <h1 className={`
                text-2xl sm:text-3xl font-bold bg-gradient-to-r 
                ${darkMode 
                  ? 'from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent' 
                  : 'from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent'
                }
                relative inline-block
              `}>
                {title}
                <motion.div
                  layoutId="titleUnderline"
                  className={`
                    absolute bottom-0 left-0 right-0 h-1
                    bg-gradient-to-r from-emerald-500 to-teal-500
                  `}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                />
              </h1>
            </motion.div>

            {/* Right Section - Action Icons */}
            <motion.div
              variants={iconGroupVariants}
              className="flex items-center gap-1 sm:gap-2"
            >
              {/* Notification Icon */}
              <motion.button
                variants={iconVariants}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                className={`
                  p-2 rounded-lg transition-all duration-300 relative
                  ${darkMode 
                    ? 'hover:bg-slate-800/50 text-slate-300 hover:text-emerald-400' 
                    : 'hover:bg-slate-100 text-slate-700 hover:text-emerald-600'
                  }
                `}
                title="Notifications"
              >
                <Bell size={20} />
                {notificationCount > 0 && (
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                    className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"
                  />
                )}
                {notificationCount > 0 && (
                  <span className={`
                    absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-bold
                    flex items-center justify-center
                    ${darkMode ? 'bg-red-600 text-white' : 'bg-red-500 text-white'}
                  `}>
                    {notificationCount}
                  </span>
                )}
              </motion.button>

              {/* Theme Toggle */}
              <motion.button
                variants={iconVariants}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                onClick={onThemeToggle}
                className={`
                  p-2 rounded-lg transition-all duration-300
                  ${darkMode 
                    ? 'hover:bg-slate-800/50 text-yellow-400 hover:text-yellow-300' 
                    : 'hover:bg-slate-100 text-slate-700 hover:text-slate-600'
                  }
                `}
                title="Toggle theme"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                variants={iconVariants}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`
                  md:hidden p-2 rounded-lg transition-all duration-300
                  ${darkMode 
                    ? 'hover:bg-slate-800/50 text-slate-300 hover:text-emerald-400' 
                    : 'hover:bg-slate-100 text-slate-700 hover:text-emerald-600'
                  }
                `}
                title="Menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.button>

              {/* Desktop Menu Button */}
              <motion.button
                variants={iconVariants}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                onClick={onMenuClick}
                className={`
                  hidden md:flex p-2 rounded-lg transition-all duration-300
                  ${darkMode 
                    ? 'hover:bg-slate-800/50 text-slate-300 hover:text-emerald-400' 
                    : 'hover:bg-slate-100 text-slate-700 hover:text-emerald-600'
                  }
                `}
                title="Menu"
              >
                <Menu size={20} />
              </motion.button>
            </motion.div>
          </div>

          {/* Mobile Menu */}
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: mobileMenuOpen ? 1 : 0,
              height: mobileMenuOpen ? 'auto' : 0
            }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
          >
            <div className={`
              py-4 px-2 border-t
              ${darkMode ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200/50'}
            `}>
              <div className={`
                p-3 rounded-lg
                ${darkMode ? 'bg-slate-800/50 text-slate-300' : 'bg-slate-50 text-slate-700'}
              `}>
                <p className="text-xs font-medium opacity-75 mb-1">Current Location</p>
                <p className="font-semibold">{location}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Decorative gradient line */}
        <motion.div
          className="h-0.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 opacity-20"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        />
      </motion.header>
    </>
  );
}
