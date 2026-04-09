import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, Calendar, Filter, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import DashboardCard from './DashboardCard';

export default function ReportsCard({ index = 2 }) {
  const { user, isAuthenticated } = useAuth();
  
  const [selectedRange, setSelectedRange] = useState('week');
  const [selectedType, setSelectedType] = useState('all');

  // Use real data if authenticated, otherwise show 0 data
  const reports = isAuthenticated && user?.stats ? {
    week: {
      plastic: user.stats.weeklyActivity * 0.4,
      paper: user.stats.weeklyActivity * 0.3,
      glass: user.stats.weeklyActivity * 0.2,
      organic: user.stats.weeklyActivity * 0.1,
    },
    month: {
      plastic: user.stats.totalDisposed * 0.4,
      paper: user.stats.totalDisposed * 0.3,
      glass: user.stats.totalDisposed * 0.2,
      organic: user.stats.totalDisposed * 0.1,
    },
    year: {
      plastic: user.stats.totalDisposed * 3 * 0.4,
      paper: user.stats.totalDisposed * 3 * 0.3,
      glass: user.stats.totalDisposed * 3 * 0.2,
      organic: user.stats.totalDisposed * 3 * 0.1,
    },
  } : {
    week: {
      plastic: 0,
      paper: 0,
      glass: 0,
      organic: 0,
    },
    month: {
      plastic: 0,
      paper: 0,
      glass: 0,
      organic: 0,
    },
    year: {
      plastic: 0,
      paper: 0,
      glass: 0,
      organic: 0,
    },
  };

  const wasteTypes = [
    { key: 'plastic', label: 'Plastic', color: '#3b82f6' },
    { key: 'paper', label: 'Paper', color: '#f59e0b' },
    { key: 'glass', label: 'Glass', color: '#0891b2' },
    { key: 'organic', label: 'Organic', color: '#10b981' },
  ];

  const timeRanges = [
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'year', label: 'This Year' },
  ];

  // Calculate totals
  const currentReport = reports[selectedRange];
  const total = useMemo(() => {
    return Object.values(currentReport).reduce((a, b) => a + b, 0);
  }, [selectedRange]);

  const filteredData = useMemo(() => {
    if (selectedType === 'all') return wasteTypes;
    return wasteTypes.filter((w) => w.key === selectedType);
  }, [selectedType]);

  const maxValue = Math.max(...Object.values(currentReport));

  return (
    <DashboardCard
      title="Reports & Analytics"
      description="View detailed waste management reports"
      icon={BarChart3}
      index={index}
    >
      {/* Filters Section */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap: '10px',
          marginBottom: '24px',
        }}
      >
        {/* Time Range Filter */}
        <div>
          <label
            style={{
              fontSize: '11px',
              fontWeight: '600',
              color: '#1f2937',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '6px',
            }}
          >
            <Calendar size={12} style={{ display: 'inline', marginRight: '4px' }} />
            Time Range
          </label>
          <div style={{ display: 'flex', gap: '4px' }}>
            {timeRanges.map((range) => (
              <motion.button
                key={range.value}
                onClick={() => setSelectedRange(range.value)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: '6px 12px',
                  fontSize: '12px',
                  fontWeight: '600',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  background:
                    selectedRange === range.value
                      ? 'linear-gradient(135deg, #059669 0%, #10b981 100%)'
                      : 'rgba(5, 150, 105, 0.1)',
                  color: selectedRange === range.value ? 'white' : '#1f2937',
                  transition: 'all 0.2s ease',
                }}
              >
                {range.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Waste Type Filter */}
        <div>
          <label
            style={{
              fontSize: '11px',
              fontWeight: '600',
              color: '#1f2937',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '6px',
            }}
          >
            <Filter size={12} style={{ display: 'inline', marginRight: '4px' }} />
            Waste Type
          </label>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            style={{
              width: '100%',
              padding: '6px 8px',
              fontSize: '12px',
              border: '1px solid rgba(5, 150, 105, 0.3)',
              borderRadius: '6px',
              background: 'white',
              color: '#1f2937',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            <option value="all">All Types</option>
            {wasteTypes.map((type) => (
              <option key={type.key} value={type.key}>
                {type.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Chart-like visualization with bars */}
      <div style={{ marginBottom: '24px' }}>
        <h4
          style={{
            fontSize: '13px',
            fontWeight: '600',
            color: '#1f2937',
            marginBottom: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          Breakdown by Type
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <AnimatePresence>
            {wasteTypes
              .filter((type) => selectedType === 'all' || selectedType === type.key)
              .map((type, idx) => {
                const value = currentReport[type.key];
                const percentage = (value / maxValue) * 100;

                return (
                  <motion.div
                    key={type.key}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: idx * 0.08 }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '6px',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '12px',
                          fontWeight: '600',
                          color: '#1f2937',
                        }}
                      >
                        {type.label}
                      </span>
                      <span
                        style={{
                          fontSize: '12px',
                          fontWeight: '700',
                          color: type.color,
                        }}
                      >
                        {value} kg
                      </span>
                    </div>
                    <div
                      style={{
                        height: '6px',
                        background: `${type.color}15`,
                        borderRadius: '3px',
                        overflow: 'hidden',
                        border: `1px solid ${type.color}30`,
                      }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ delay: 0.1 + idx * 0.08, duration: 0.6 }}
                        style={{
                          height: '100%',
                          background: `linear-gradient(90deg, ${type.color} 0%, ${type.color}cc 100%)`,
                          borderRadius: '3px',
                        }}
                      />
                    </div>
                  </motion.div>
                );
              })}
          </AnimatePresence>
        </div>
      </div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '12px',
          marginBottom: '16px',
        }}
      >
        <div
          style={{
            padding: '14px',
            background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.08) 0%, rgba(10, 180, 150, 0.08) 100%)',
            borderRadius: '10px',
            border: '1px solid rgba(5, 150, 105, 0.15)',
          }}
        >
          <div
            style={{
              fontSize: '11px',
              color: '#6b7280',
              fontWeight: '600',
              marginBottom: '4px',
              textTransform: 'uppercase',
            }}
          >
            Total Waste
          </div>
          <div
            style={{
              fontSize: '20px',
              fontWeight: '700',
              color: '#1f2937',
            }}
          >
            {total.toFixed(1)} kg
          </div>
        </div>

        <div
          style={{
            padding: '14px',
            background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.08) 0%, rgba(10, 180, 150, 0.08) 100%)',
            borderRadius: '10px',
            border: '1px solid rgba(5, 150, 105, 0.15)',
          }}
        >
          <div
            style={{
              fontSize: '11px',
              color: '#6b7280',
              fontWeight: '600',
              marginBottom: '4px',
              textTransform: 'uppercase',
            }}
          >
            Avg per Item
          </div>
          <div
            style={{
              fontSize: '20px',
              fontWeight: '700',
              color: '#1f2937',
            }}
          >
            {(total / 4).toFixed(1)} kg
          </div>
        </div>
      </motion.div>

      {/* Recommendation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{
          padding: '12px',
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(8, 145, 178, 0.08) 100%)',
          borderRadius: '8px',
          border: '1px solid rgba(59, 130, 246, 0.15)',
          display: 'flex',
          gap: '8px',
        }}
      >
        <TrendingUp size={16} style={{ color: '#3b82f6', flexShrink: 0 }} />
        <p
          style={{
            fontSize: '12px',
            color: '#1f2937',
            margin: 0,
            lineHeight: '1.5',
          }}
        >
          <strong>Insight:</strong> Your plastic waste is the highest. Consider using eco-friendly alternatives!
        </p>
      </motion.div>
    </DashboardCard>
  );
}
