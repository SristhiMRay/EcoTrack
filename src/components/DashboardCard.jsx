import React from 'react';
import { motion } from 'framer-motion';

export default function DashboardCard({ 
  title, 
  description, 
  children, 
  icon: Icon = null, 
  className = '',
  index = 0 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        delay: index * 0.1, 
        type: 'spring', 
        stiffness: 300,
        damping: 30
      }}
      whileHover={{ y: -8 }}
      className={`dashboard-card ${className}`}
      style={{
        position: 'relative',
        padding: '32px',
        background: 'backdrop-blur-md bg-white/80',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.4)',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05), 0 0 40px rgba(5, 150, 105, 0.1)',
        transition: 'all 0.3s ease',
        overflow: 'hidden',
      }}
    >
      {/* Gradient background overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '200px',
          height: '200px',
          background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.1) 0%, rgba(10, 180, 150, 0.05) 100%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          filter: 'blur(40px)',
        }}
      />

      {/* Content wrapper */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header with icon and title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          {Icon && (
            <motion.div
              whileHover={{ scale: 1.2, rotate: 10 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '48px',
                height: '48px',
                background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                borderRadius: '12px',
              }}
            >
              <Icon size={24} color="white" strokeWidth={2} />
            </motion.div>
          )}
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: '18px',
                fontWeight: '700',
                color: '#1f2937',
              }}
            >
              {title}
            </h3>
            {description && (
              <p
                style={{
                  margin: '4px 0 0 0',
                  fontSize: '13px',
                  color: '#6b7280',
                }}
              >
                {description}
              </p>
            )}
          </div>
        </div>

        {/* Main content */}
        <div style={{ marginTop: '16px' }}>
          {children}
        </div>
      </div>
    </motion.div>
  );
}
