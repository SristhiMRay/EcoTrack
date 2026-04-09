import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { motion } from 'framer-motion';
import { MapPin, Zap, Navigation, AlertCircle, Leaf } from 'lucide-react';

export default function SmartDisposal() {
  const [darkMode, setDarkMode] = useState(false);
  const [location, setLocation] = useState('Engineering Block, Floor 3');
  const [notificationsCount, setNotificationsCount] = useState(3);

  const handleThemeToggle = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleMenuClick = () => {
    console.log('Menu clicked');
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      {/* Header */}
      <PageHeader 
        title="Smart Disposal"
        location={location}
        notificationCount={notificationsCount}
        darkMode={darkMode}
        onThemeToggle={handleThemeToggle}
        onMenuClick={handleMenuClick}
      />

      {/* Main Content */}
      <main className={`
        min-h-screen transition-colors duration-300
        ${darkMode 
          ? 'bg-slate-950' 
          : 'bg-gradient-to-b from-slate-50 to-blue-50'
        }
      `}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          
          {/* Quick Stats */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            <motion.div
              variants={itemVariants}
              className={`
                p-6 rounded-xl backdrop-blur-xl transition-all duration-300
                ${darkMode 
                  ? 'bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 hover:border-emerald-500/50' 
                  : 'bg-gradient-to-br from-white to-blue-50 border border-blue-200 hover:border-emerald-300 shadow-lg'
                }
                hover:shadow-xl hover:shadow-emerald-500/20
              `}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Nearest Bin
                </h3>
                <Zap className="text-emerald-500" size={24} />
              </div>
              <p className={`text-3xl font-bold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'} mb-2`}>
                23 steps
              </p>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Engineering Block Ground Floor
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className={`
                p-6 rounded-xl backdrop-blur-xl transition-all duration-300
                ${darkMode 
                  ? 'bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 hover:border-blue-500/50' 
                  : 'bg-gradient-to-br from-white to-green-50 border border-green-200 hover:border-blue-300 shadow-lg'
                }
                hover:shadow-xl hover:shadow-blue-500/20
              `}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Bin Capacity
                </h3>
                <AlertCircle className="text-yellow-500" size={24} />
              </div>
              <p className={`text-3xl font-bold ${darkMode ? 'text-yellow-400' : 'text-yellow-600'} mb-2`}>
                75%
              </p>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full" style={{width: '75%'}}></div>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className={`
                p-6 rounded-xl backdrop-blur-xl transition-all duration-300
                ${darkMode 
                  ? 'bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 hover:border-cyan-500/50' 
                  : 'bg-gradient-to-br from-white to-cyan-50 border border-cyan-200 hover:border-cyan-300 shadow-lg'
                }
                hover:shadow-xl hover:shadow-cyan-500/20
              `}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Your Impact
                </h3>
                <Leaf className="text-teal-500" size={24} />
              </div>
              <p className={`text-3xl font-bold ${darkMode ? 'text-teal-400' : 'text-teal-600'} mb-2`}>
                2.5 kg
              </p>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Waste disposed properly this month
              </p>
            </motion.div>
          </motion.div>

          {/* Nearby Bins Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <h2 className={`
              text-2xl font-bold mb-6
              ${darkMode ? 'text-white' : 'text-slate-900'}
            `}>
              Nearby Bins
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'Engineering Block', distance: '23 steps', capacity: 75, type: 'General Waste' },
                { name: 'Library Entrance', distance: '45 steps', capacity: 45, type: 'Recyclables' },
                { name: 'Cafeteria Area', distance: '67 steps', capacity: 90, type: 'Organic Waste' },
              ].map((bin, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className={`
                    p-6 rounded-xl backdrop-blur-xl transition-all duration-300 cursor-pointer
                    ${darkMode 
                      ? 'bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800/80' 
                      : 'bg-white/50 border border-slate-200/50 hover:bg-white/80 shadow-lg'
                    }
                  `}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {bin.name}
                      </p>
                      <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        {bin.type}
                      </p>
                    </div>
                    <Navigation className="text-emerald-500" size={20} />
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        Capacity
                      </span>
                      <span className={`text-xs font-bold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {bin.capacity}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-300/30 rounded-full h-2">
                      <motion.div
                        className="h-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${bin.capacity}%` }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                      />
                    </div>
                  </div>

                  <p className={`text-sm font-semibold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                    {bin.distance} away
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-emerald-500/50 transition-all duration-300"
            >
              Navigate to Nearest Bin
            </motion.button>
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`
                px-8 py-4 font-semibold rounded-lg transition-all duration-300
                ${darkMode
                  ? 'bg-slate-800 text-white hover:bg-slate-700'
                  : 'bg-slate-200 text-slate-900 hover:bg-slate-300'
                }
              `}
            >
              View All Bins on Map
            </motion.button>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
