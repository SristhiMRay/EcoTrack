import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Activity, Award, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import DashboardCard from './DashboardCard';

export default function StatsCard({ index = 0 }) {
  const { user, isAuthenticated } = useAuth();

  // Use real data if authenticated, otherwise 0
  const stats = isAuthenticated && user?.stats ? {
    totalActions: user.stats.totalActions,
    weeklyActivity: user.stats.weeklyActivity,
    pointsEarned: user.stats.pointsEarned,
    weeklyTrend: '+12%',
    activityTrend: '+5%',
    pointsTrend: '+8%',
  } : {
    totalActions: 0,
    weeklyActivity: 0,
    pointsEarned: 0,
    weeklyTrend: '0%',
    activityTrend: '0%',
    pointsTrend: '0%',
  };

  const statItems = [
    {
      label: 'Total Actions',
      value: stats.totalActions,
      icon: TrendingUp,
      trend: stats.weeklyTrend,
      color: '#10b981',
    },
    {
      label: 'Weekly Activity',
      value: stats.weeklyActivity,
      icon: Activity,
      trend: stats.activityTrend,
      color: '#14b8a6',
    },
  ];

  return (
    <DashboardCard
      title="Your Stats"
      description="Track your waste management progress"
      icon={TrendingUp}
      index={index}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap: '16px',
          marginTop: '24px',
        }}
      >
        {statItems.map((stat, idx) => {
          const StatIcon = stat.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + idx * 0.1 }}
              whileHover={{ scale: 1.05, y: -4 }}
              style={{
                padding: '16px',
                background: `linear-gradient(135deg, ${stat.color}15 0%, ${stat.color}08 100%)`,
                borderRadius: '12px',
                border: `1px solid ${stat.color}30`,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                }}
              >
                <StatIcon size={18} style={{ color: stat.color }} strokeWidth={2} />
                <motion.div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2px',
                    fontSize: '12px',
                    color: '#10b981',
                    fontWeight: '600',
                  }}
                >
                  {stat.trend}
                  <ArrowUpRight size={12} />
                </motion.div>
              </div>
              <div
                style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#1f2937',
                  marginBottom: '4px',
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: '12px',
                  color: '#6b7280',
                  fontWeight: '500',
                }}
              >
                {stat.label}
              </div>

              {/* Progress bar */}
              <div
                style={{
                  marginTop: '12px',
                  height: '4px',
                  background: `${stat.color}20`,
                  borderRadius: '2px',
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${30 + idx * 25}%` }}
                  transition={{ delay: 0.3, duration: 1 }}
                  style={{
                    height: '100%',
                    background: `linear-gradient(90deg, ${stat.color} 0%, ${stat.color}80 100%)`,
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Summary section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{
          marginTop: '24px',
          padding: '16px',
          background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.05) 0%, rgba(10, 180, 150, 0.05) 100%)',
          borderRadius: '12px',
          border: '1px solid rgba(5, 150, 105, 0.1)',
        }}
      >
        <p
          style={{
            fontSize: '13px',
            color: '#6b7280',
            margin: 0,
            lineHeight: '1.6',
          }}
        >
          <strong style={{ color: '#1f2937' }}>Monthly Target:</strong> Keep up your waste management habits! 
          You've achieved {Math.round((stats.weeklyActivity / 20) * 100)}% of this week's target.
        </p>
      </motion.div>
    </DashboardCard>
  );
}
