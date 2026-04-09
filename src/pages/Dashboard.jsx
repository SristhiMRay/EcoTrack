import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();

  // Calculate stats from history
  const calculateStats = () => {
    if (!user?.history) return { totalActions: 0, wasteTypes: {}, locations: {} };

    let totalActions = user.history.length;
    let wasteTypes = {};

    user.history.forEach(entry => {
      // Count waste types
      wasteTypes[entry.type] = (wasteTypes[entry.type] || 0) + 1;
    });

    return { totalActions, wasteTypes, locations: {} };
  };

  const stats = calculateStats();

  return (
    <div className="dashboard-container">
      {/* User Profile Header */}
      <section style={{ padding: '20px 20px 0 20px', background: 'linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 50%, #e0f2fe 100%)' }}>
        <div className="dashboard-wrapper">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              padding: '24px',
              background: 'linear-gradient(135deg, rgba(29, 92, 92, 0.1) 0%, rgba(45, 122, 122, 0.05) 100%)',
              borderRadius: '16px',
              border: '1px solid rgba(30, 92, 92, 0.2)',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <div style={{ fontSize: '48px' }}>👤</div>
            <div>
              <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#1e5c5c', margin: '0 0 4px 0' }}>
                Welcome, {user?.name || 'User'}!
              </h2>
              <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
                {user?.email}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section with Graph */}
      <section style={{ padding: '40px 20px', background: 'linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 50%, #e0f2fe 100%)' }}>
        <div className="dashboard-wrapper">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: '40px', textAlign: 'center' }}
          >
            <h1 style={{
              fontSize: '32px',
              fontWeight: '800',
              color: '#1f2937',
              margin: '0 0 8px 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
            }}>
              📊 Your Stats
            </h1>
            <p style={{
              fontSize: '16px',
              color: '#6b7280',
              margin: 0,
            }}>
              Track your waste management progress
            </p>
          </motion.div>

          {/* Stats Cards Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '24px',
              marginBottom: '40px',
            }}
          >
            {/* Total Actions Card */}
            <motion.div
              whileHover={{ y: -4 }}
              style={{
                padding: '28px',
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 253, 244, 0.95) 100%)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                border: '1px solid rgba(5, 150, 105, 0.2)',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05), 0 0 40px rgba(5, 150, 105, 0.08)',
                transition: 'all 0.3s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280', margin: 0, textTransform: 'uppercase', letterSpacing: '0.5px' }}>📈 Total Actions</h3>
                <span style={{ fontSize: '14px', fontWeight: '700', color: '#059669' }}>+12% ↗</span>
              </div>
              <p style={{ fontSize: '48px', fontWeight: '900', color: '#1f2937', margin: '16px 0', lineHeight: 1 }}>
                {stats.totalActions}
              </p>
              <div style={{
                height: '8px',
                background: 'linear-gradient(90deg, rgba(5, 150, 105, 0.2) 0%, rgba(5, 150, 105, 0.1) 100%)',
                borderRadius: '4px',
                overflow: 'hidden',
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((stats.totalActions / 50) * 100, 100)}%` }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #059669 0%, #10b981 100%)',
                  }}
                />
              </div>
            </motion.div>

            {/* Weekly Activity Card */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ delay: 0.1 }}
              style={{
                padding: '28px',
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 253, 244, 0.95) 100%)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                border: '1px solid rgba(5, 150, 105, 0.2)',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05), 0 0 40px rgba(5, 150, 105, 0.08)',
                transition: 'all 0.3s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280', margin: 0, textTransform: 'uppercase', letterSpacing: '0.5px' }}>⚡ Weekly Activity</h3>
                <span style={{ fontSize: '14px', fontWeight: '700', color: '#059669' }}>+5% ↗</span>
              </div>
              <p style={{ fontSize: '48px', fontWeight: '900', color: '#1f2937', margin: '16px 0', lineHeight: 1 }}>
                {Math.floor(stats.totalActions / 7) || 0}
              </p>
              <div style={{
                height: '8px',
                background: 'linear-gradient(90deg, rgba(5, 150, 105, 0.2) 0%, rgba(5, 150, 105, 0.1) 100%)',
                borderRadius: '4px',
                overflow: 'hidden',
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((stats.totalActions / 70) * 100, 100)}%` }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%)',
                  }}
                />
              </div>
            </motion.div>

            {/* Waste Types Card */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ delay: 0.2 }}
              style={{
                padding: '28px',
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 253, 244, 0.95) 100%)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                border: '1px solid rgba(5, 150, 105, 0.2)',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05), 0 0 40px rgba(5, 150, 105, 0.08)',
                transition: 'all 0.3s ease',
              }}
            >
              <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280', margin: '0 0 20px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>♻️ Waste Types</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {Object.entries(stats.wasteTypes).map(([type, count], idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280', minWidth: '70px' }}>{type}</span>
                    <div style={{ flex: 1, height: '8px', background: 'rgba(5, 150, 105, 0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(count / stats.totalActions) * 100}%` }}
                        transition={{ delay: 0.3 + idx * 0.1, duration: 0.6 }}
                        style={{
                          height: '100%',
                          background: ['#10b981', '#14b8a6', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6'][idx % 6],
                        }}
                      />
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: '#1f2937', minWidth: '30px', textAlign: 'right' }}>{count}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Waste Disposal History Section */}
      {user?.history && user.history.length > 0 ? (
        <section style={{ padding: '40px 20px', background: '#fafbfc', minHeight: 'calc(100vh - 600px)' }}>
          <div className="dashboard-wrapper">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              style={{
                padding: '32px',
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 253, 244, 0.95) 100%)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                border: '1px solid rgba(5, 150, 105, 0.2)',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05), 0 0 40px rgba(5, 150, 105, 0.08)',
              }}
            >
              <h2 style={{
                fontSize: '24px',
                fontWeight: '800',
                color: '#1f2937',
                marginBottom: '32px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}>
                <div style={{
                  width: '6px',
                  height: '28px',
                  background: 'linear-gradient(180deg, #059669 0%, #10b981 100%)',
                  borderRadius: '3px',
                }} />
                Waste Disposal History 📦
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {user.history.map((entry, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + idx * 0.05, duration: 0.4 }}
                    style={{
                      padding: '16px',
                      background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.05) 0%, rgba(10, 180, 150, 0.05) 100%)',
                      borderLeft: '4px solid #059669',
                      borderRadius: '8px',
                      border: '1px solid rgba(5, 150, 105, 0.15)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(5, 150, 105, 0.1)';
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    <div>
                      <p style={{
                        fontSize: '14px',
                        fontWeight: '700',
                        color: '#1f2937',
                        margin: '0 0 4px 0',
                      }}>
                        {entry.type} disposed (Bin {entry.binId})
                      </p>
                      <p style={{
                        fontSize: '12px',
                        color: '#6b7280',
                        margin: 0,
                      }}>
                        {entry.date}
                      </p>
                    </div>
                    <div style={{
                      fontSize: '24px',
                      padding: '8px 12px',
                    }}>
                      {entry.type === 'Plastic' && '♻️'}
                      {entry.type === 'Paper' && '📄'}
                      {entry.type === 'Glass' && '🍾'}
                      {entry.type === 'Metal' && '🥫'}
                      {entry.type === 'Organic' && '🍎'}
                      {entry.type === 'Other' && '🗑️'}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      ) : (
        <section style={{ padding: '80px 20px', background: '#fafbfc', minHeight: 'calc(100vh - 400px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="dashboard-wrapper">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              style={{
                textAlign: 'center',
                padding: '60px 40px',
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 253, 244, 0.95) 100%)',
                borderRadius: '20px',
                border: '1px solid rgba(5, 150, 105, 0.2)',
              }}
            >
              <div style={{ fontSize: '80px', marginBottom: '24px' }}>🌱</div>
              <h2 style={{
                fontSize: '28px',
                fontWeight: '800',
                color: '#1f2937',
                margin: '0 0 12px 0',
              }}>
                No disposals yet
              </h2>
              <p style={{
                fontSize: '16px',
                color: '#6b7280',
                margin: '0 0 32px 0',
                maxWidth: '400px',
              }}>
                Start tracking your waste management journey by finding a bin near you!
              </p>
              <a
                href="/find-bin"
                style={{
                  display: 'inline-block',
                  padding: '12px 32px',
                  background: 'linear-gradient(135deg, #1e5c5c 0%, #2d7a7a 100%)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: '600',
                  fontSize: '14px',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  cursor: 'pointer',
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 16px rgba(30, 92, 92, 0.2)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                🗑️ Find a Bin Now
              </a>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}
