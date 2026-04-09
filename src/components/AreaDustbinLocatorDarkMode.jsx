import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Zap,
  AlertCircle,
  CheckCircle,
  Moon,
  Sun,
  Loader,
  MoreVertical,
  Navigation,
  Droplet,
} from 'lucide-react';
import areaLocationData from '../data/areaLocationData.json';
import './AreaDustbinLocatorPremium.css';

// ===== BIN CARD COMPONENT (Dark Mode) =====
function BinCardDark({ dustbin, index, isNearest, isDarkMode }) {
  const getCapacityStatus = (steps) => {
    if (steps <= 5) return { label: 'Empty', color: 'emerald', icon: CheckCircle };
    if (steps <= 15) return { label: 'Medium', color: 'amber', icon: AlertCircle };
    return { label: 'Far', color: 'orange', icon: AlertCircle };
  };

  const status = getCapacityStatus(dustbin.steps);
  const StatusIcon = status.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, type: 'spring', stiffness: 300 }}
      whileHover={{ y: -8, boxShadow: isDarkMode ? '0 20px 40px rgba(0, 0, 0, 0.5)' : '0 20px 40px rgba(0, 0, 0, 0.1)' }}
      className="relative group"
    >
      {/* Gradient Blur Background */}
      <div className={`absolute inset-0 bg-gradient-to-br from-emerald-500 via-teal-500 to-blue-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />

      {/* Card Container */}
      <div
        className={`
          relative backdrop-blur-md rounded-2xl p-6 transition-all duration-300
          ${
            isDarkMode
              ? `bg-slate-800/60 border border-slate-700/50 ${isNearest ? 'ring-2 ring-emerald-400 shadow-2xl' : 'shadow-lg'}`
              : `bg-white/80 border border-white/40 ${isNearest ? 'ring-2 ring-emerald-400 shadow-2xl' : 'shadow-lg'}`
          }
        `}
      >
        {/* Nearest Badge */}
        {isNearest && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-3 left-1/2 transform -translate-x-1/2"
          >
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              ⭐ Nearest
            </span>
          </motion.div>
        )}

        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              isDarkMode ? 'bg-emerald-500/20' : 'bg-emerald-100'
            }`}>
              <Droplet className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className={`font-bold text-sm line-clamp-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                {dustbin.location}
              </h3>
              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {dustbin.description}
              </p>
            </div>
          </div>
          <button className={`transition-colors ${isDarkMode ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`}>
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>

        {/* Distance Display */}
        <div className={`rounded-xl p-4 mb-4 ${
          isDarkMode 
            ? 'bg-slate-700/50 border border-slate-600/50' 
            : 'bg-gradient-to-r from-emerald-50 to-teal-50'
        }`}>
          <div className="flex items-end justify-between mb-3">
            <span className={`text-xs font-semibold uppercase tracking-wider ${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Distance
            </span>
            <motion.span
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className={`
                flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg
                ${status.color === 'emerald' ? (isDarkMode ? 'bg-emerald-500/30 text-emerald-300' : 'bg-emerald-100 text-emerald-700') : ''}
                ${status.color === 'amber' ? (isDarkMode ? 'bg-amber-500/30 text-amber-300' : 'bg-amber-100 text-amber-700') : ''}
                ${status.color === 'orange' ? (isDarkMode ? 'bg-orange-500/30 text-orange-300' : 'bg-orange-100 text-orange-700') : ''}
              `}
            >
              <StatusIcon className="w-3.5 h-3.5" />
              {status.label}
            </motion.span>
          </div>

          {/* Big Steps Number */}
          <div className="text-center">
            <motion.span
              key={dustbin.steps}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`text-4xl font-black bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent`}
            >
              {dustbin.steps}
            </motion.span>
            <p className={`text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>steps</p>
          </div>

          {/* Progress Bar */}
          <div className={`mt-3 w-full h-2.5 rounded-full overflow-hidden ${
            isDarkMode ? 'bg-slate-600/50' : 'bg-gray-200/50'
          }`}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((dustbin.steps / 100) * 100, 100)}%` }}
              transition={{ delay: 0.2, duration: 0.8, type: 'spring' }}
              className={`h-full rounded-full ${
                status.color === 'emerald' ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' :
                status.color === 'amber' ? 'bg-gradient-to-r from-amber-400 to-amber-500' :
                'bg-gradient-to-r from-orange-400 to-orange-500'
              }`}
            />
          </div>

          <p className={`text-xs text-center mt-2 font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            ≈ {dustbin.meters}m walking distance
          </p>
        </div>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full py-3 px-4 rounded-xl font-semibold text-white
            bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600
            transition-all duration-300 shadow-lg hover:shadow-xl
            flex items-center justify-center gap-2 group`}
        >
          <Navigation className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          Get Directions
        </motion.button>
      </div>
    </motion.div>
  );
}

// ===== AREA SELECTOR BUTTON (Dark) =====
function AreaSelectorButtonDark({ area, isSelected, onClick, isDarkMode }) {
  return (
    <motion.button
      onClick={onClick}
      layout
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative px-6 py-4 rounded-xl font-bold text-sm transition-all duration-300
        flex items-center justify-center gap-3
        ${
          isSelected
            ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-xl'
            : isDarkMode
            ? 'bg-slate-800/60 backdrop-blur-md text-gray-300 border border-slate-700/50 hover:shadow-lg'
            : 'bg-white/80 backdrop-blur-md text-gray-700 border border-white/40 hover:shadow-lg'
        }
      `}
    >
      <span className="text-xl">{area.icon}</span>
      <span className="hidden sm:inline">{area.name}</span>
      {isSelected && (
        <motion.div layoutId="activeTab" className={`absolute bottom-0 left-0 right-0 h-1 rounded-t-lg ${
          isDarkMode ? 'bg-emerald-400' : 'bg-white'
        }`} />
      )}
    </motion.button>
  );
}

// ===== MAIN DARK MODE COMPONENT =====
export default function AreaDustbinLocatorDarkMode() {
  const [selectedArea, setSelectedArea] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { areas } = areaLocationData;

  React.useEffect(() => {
    if (!selectedArea && areas.length > 0) {
      setSelectedArea(areas[0].id);
    }
  }, []);

  const handleAreaChange = (areaId) => {
    setIsLoading(true);
    setTimeout(() => {
      setSelectedArea(areaId);
      setIsLoading(false);
    }, 300);
  };

  const currentArea = areas.find((area) => area.id === selectedArea);

  if (!currentArea) return null;

  const closestBin = currentArea.dustbins.reduce((prev, current) =>
    prev.steps < current.steps ? prev : current
  );

  const sortedBins = [...currentArea.dustbins].sort((a, b) => a.steps - b.steps);

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-500 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' 
        : 'bg-gradient-to-br from-slate-50 via-emerald-50 to-blue-50'
    }`}>
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: isDarkMode ? [0.1, 0.05, 0.1] : [0.3, 0.2, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className={`absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl ${
            isDarkMode ? 'bg-emerald-600' : 'bg-emerald-300'
          }`}
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: isDarkMode ? [0.08, 0.04, 0.08] : [0.2, 0.15, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className={`absolute -bottom-32 -left-32 w-72 h-72 rounded-full blur-3xl ${
            isDarkMode ? 'bg-blue-600' : 'bg-blue-300'
          }`}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* Header with Theme Toggle */}
        <div className="flex justify-between items-start mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center flex-1"
          >
            <div className="flex items-center justify-center gap-2 mb-3">
              <MapPin className={`w-8 h-8 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
              <h1 className={`text-4xl sm:text-5xl font-black ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent'
                  : 'bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent'
              }`}>
                Campus Dustbin Map
              </h1>
            </div>
            <p className={`text-lg font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Find the nearest eco-friendly dustbin instantly
            </p>
          </motion.div>

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-3 rounded-xl transition-all ${
              isDarkMode 
                ? 'bg-slate-700/50 text-amber-300 hover:bg-slate-600' 
                : 'bg-white/80 text-gray-700 hover:bg-white'
            }`}
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </motion.button>
        </div>

        {/* Area Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex gap-2 overflow-x-auto pb-2 sm:justify-center flex-wrap">
            {areas.map((area) => (
              <AreaSelectorButtonDark
                key={area.id}
                area={area}
                isSelected={selectedArea === area.id}
                onClick={() => handleAreaChange(area.id)}
                isDarkMode={isDarkMode}
              />
            ))}
          </div>
        </motion.div>

        {/* Area Info Card */}
        <motion.div
          key={currentArea.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className={`backdrop-blur-md border rounded-2xl p-8 mb-8 shadow-xl transition-all ${
            isDarkMode
              ? 'bg-slate-800/60 border-slate-700/50'
              : 'bg-white/80 border-white/40'
          }`}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
              isDarkMode 
                ? 'bg-slate-700/50' 
                : 'bg-gradient-to-br from-emerald-100 to-teal-100'
            }`}>
              <span className="text-4xl">{currentArea.icon}</span>
            </div>
            <div>
              <h2 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {currentArea.name}
              </h2>
              <p className={`font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {currentArea.description}
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className={`rounded-xl p-4 text-center border transition-all ${
                isDarkMode
                  ? 'bg-slate-700/30 border-emerald-500/30'
                  : 'bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200/50'
              }`}
            >
              <p className="text-2xl font-black text-emerald-400">
                {currentArea.dustbins.length}
              </p>
              <p className={`text-xs font-semibold ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Total Bins
              </p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className={`rounded-xl p-4 text-center border transition-all ${
                isDarkMode
                  ? 'bg-slate-700/30 border-blue-500/30'
                  : 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200/50'
              }`}
            >
              <p className="text-2xl font-black text-blue-400">
                {Math.min(...currentArea.dustbins.map((d) => d.steps))}
              </p>
              <p className={`text-xs font-semibold ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Closest
              </p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className={`rounded-xl p-4 text-center border transition-all ${
                isDarkMode
                  ? 'bg-slate-700/30 border-amber-500/30'
                  : 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200/50'
              }`}
            >
              <p className="text-2xl font-black text-amber-400">
                {Math.max(...currentArea.dustbins.map((d) => d.steps))}
              </p>
              <p className={`text-xs font-semibold ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Farthest
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Nearest Bin */}
        {closestBin && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <div className="flex items-center gap-2 mb-4">
              <Zap className={`w-5 h-5 ${isDarkMode ? 'text-amber-400' : 'text-amber-500'}`} />
              <h3 className={`text-sm font-bold uppercase tracking-wider ${
                isDarkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Quick Access
              </h3>
            </div>
            <BinCardDark dustbin={closestBin} index={0} isNearest={true} isDarkMode={isDarkMode} />
          </motion.div>
        )}

        {/* All Dustbins */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <Droplet className={`w-5 h-5 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
            <h3 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              All Dustbins
            </h3>
            <span className={`ml-auto text-sm font-medium ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
              {sortedBins.length} available
            </span>
          </div>

          <AnimatePresence>
            {isLoading ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center py-12"
              >
                <Loader className={`w-8 h-8 animate-spin ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedBins.map((dustbin, index) => (
                  <BinCardDark
                    key={dustbin.id}
                    dustbin={dustbin}
                    index={index}
                    isNearest={dustbin.id === closestBin.id}
                    isDarkMode={isDarkMode}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            💡 Tip: Empty bins are ideal for your waste. Visit the nearest one!
          </p>
        </motion.div>
      </div>
    </div>
  );
}
