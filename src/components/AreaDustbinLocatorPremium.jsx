import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Zap,
  AlertCircle,
  CheckCircle,
  ChevronRight,
  Loader,
  MoreVertical,
  Navigation,
  Droplet,
} from 'lucide-react';
import areaLocationData from '../data/areaLocationData.json';
import './AreaDustbinLocatorPremium.css';

// ===== BIN CARD COMPONENT =====
function BinCard({ dustbin, index, isNearest }) {
  const getCapacityStatus = (steps) => {
    if (steps <= 5) return { label: 'Empty', color: 'emerald', icon: CheckCircle };
    if (steps <= 15) return { label: 'Medium', color: 'amber', icon: AlertCircle };
    return { label: 'Far', color: 'red', icon: AlertCircle };
  };

  const status = getCapacityStatus(dustbin.steps);
  const StatusIcon = status.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, type: 'spring', stiffness: 300 }}
      whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)' }}
      className="relative group"
    >
      {/* Gradient Blur Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 via-teal-400 to-blue-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

      {/* Card Container */}
      <div
        className={`
          relative backdrop-blur-md bg-white/80 border border-white/40
          rounded-2xl p-6 transition-all duration-300
          ${isNearest ? 'ring-2 ring-emerald-400 shadow-2xl' : 'shadow-lg'}
        `}
      >
        {/* Nearest Badge */}
        {isNearest && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-3 left-1/2 transform -translate-x-1/2"
          >
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 text-white px-3 py-1 rounded-full text-xs font-bold">
              🏆 Nearest
            </span>
          </motion.div>
        )}

        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center">
              <Droplet className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm line-clamp-2">
                {dustbin.location}
              </h3>
              <p className="text-xs text-gray-500">{dustbin.description}</p>
            </div>
          </div>
          <button className="text-gray-400 hover:text-gray-600 transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>

        {/* Distance Display - MAIN FOCUS */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-4 mb-4">
          <div className="flex items-end justify-between mb-3">
            <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Distance
            </span>
            <motion.span
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className={`
                flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg
                ${status.color === 'emerald' ? 'bg-emerald-100 text-emerald-700' : ''}
                ${status.color === 'amber' ? 'bg-amber-100 text-amber-700' : ''}
                ${status.color === 'red' ? 'bg-red-100 text-red-700' : ''}
              `}
            >
              <StatusIcon className="w-3.5 h-3.5" />
              {status.label}
            </motion.span>
          </div>

          {/* Big Steps Number with Animation */}
          <div className="text-center">
            <motion.span
              key={dustbin.steps}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent"
            >
              {dustbin.steps}
            </motion.span>
            <p className="text-xs text-gray-600 font-medium">steps</p>
          </div>

          {/* Progress Bar */}
          <div className="mt-3 w-full h-2.5 bg-gray-200/50 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((dustbin.steps / 100) * 100, 100)}%` }}
              transition={{ delay: 0.2, duration: 0.8, type: 'spring' }}
              className={`
                h-full rounded-full
                ${status.color === 'emerald' ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' : ''}
                ${status.color === 'amber' ? 'bg-gradient-to-r from-amber-400 to-amber-500' : ''}
                ${status.color === 'red' ? 'bg-gradient-to-r from-red-400 to-red-500' : ''}
              `}
            />
          </div>

          {/* Meters Info */}
          <p className="text-xs text-gray-500 text-center mt-2 font-medium">
            ≈ {dustbin.meters}m walking distance
          </p>
        </div>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-3 px-4 rounded-xl font-semibold text-white
            bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600
            transition-all duration-300 shadow-lg hover:shadow-xl
            flex items-center justify-center gap-2 group"
        >
          <Navigation className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          Get Directions
        </motion.button>
      </div>
    </motion.div>
  );
}

// ===== AREA SELECTOR BUTTON =====
function AreaSelectorButton({ area, isSelected, onClick }) {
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
            : 'bg-white/80 backdrop-blur-md text-gray-700 border border-white/40 hover:shadow-lg'
        }
      `}
    >
      <span className="text-xl">{area.icon}</span>
      <span className="hidden sm:inline">{area.name}</span>
      {isSelected && (
        <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-white rounded-t-lg" />
      )}
    </motion.button>
  );
}

// ===== MAIN COMPONENT =====
export default function AreaDustbinLocatorPremium() {
  const [selectedArea, setSelectedArea] = useState(null);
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-blue-50 relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.2, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-300 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.15, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute -bottom-32 -left-32 w-72 h-72 bg-blue-300 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <MapPin className="w-8 h-8 text-emerald-600" />
            <h1 className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Campus Dustbin Map
            </h1>
          </div>
          <p className="text-gray-600 text-lg font-medium">
            Find the nearest eco-friendly dustbin instantly
          </p>
        </motion.div>

        {/* Area Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex gap-2 overflow-x-auto pb-2 sm:justify-center flex-wrap">
            {areas.map((area) => (
              <AreaSelectorButton
                key={area.id}
                area={area}
                isSelected={selectedArea === area.id}
                onClick={() => handleAreaChange(area.id)}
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
          className="bg-white/80 backdrop-blur-md border border-white/40 rounded-2xl p-8 mb-8 shadow-xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center">
              <span className="text-4xl">{currentArea.icon}</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">{currentArea.name}</h2>
              <p className="text-gray-600 font-medium">{currentArea.description}</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 text-center border border-emerald-200/50"
            >
              <p className="text-2xl font-black text-emerald-600">
                {currentArea.dustbins.length}
              </p>
              <p className="text-xs text-gray-600 font-semibold">Total Bins</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 text-center border border-blue-200/50"
            >
              <p className="text-2xl font-black text-blue-600">
                {Math.min(...currentArea.dustbins.map((d) => d.steps))}
              </p>
              <p className="text-xs text-gray-600 font-semibold">Closest</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 text-center border border-amber-200/50"
            >
              <p className="text-2xl font-black text-amber-600">
                {Math.max(...currentArea.dustbins.map((d) => d.steps))}
              </p>
              <p className="text-xs text-gray-600 font-semibold">Farthest</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Nearest Bin Highlight */}
        {closestBin && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-amber-500" />
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">
                Quick Access
              </h3>
            </div>
            <BinCard dustbin={closestBin} index={0} isNearest={true} />
          </motion.div>
        )}

        {/* All Dustbins */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <Droplet className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-bold text-gray-800">All Dustbins</h3>
            <span className="ml-auto text-sm text-gray-500 font-medium">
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
                <Loader className="w-8 h-8 text-emerald-600 animate-spin" />
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedBins.map((dustbin, index) => (
                  <BinCard
                    key={dustbin.id}
                    dustbin={dustbin}
                    index={index}
                    isNearest={dustbin.id === closestBin.id}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-gray-600 font-medium">
            💡 Tip: Empty bins are ideal for your waste. Visit the nearest one!
          </p>
        </motion.div>
      </div>
    </div>
  );
}
