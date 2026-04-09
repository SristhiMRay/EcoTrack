import React from 'react';
import { motion } from 'framer-motion';
import { History, CheckCircle, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import DashboardCard from './DashboardCard';

export default function HistoryImpactCard({ index = 1 }) {
  const { user, isAuthenticated } = useAuth();

  // Get areas from user history
  const areas = isAuthenticated && user?.history && user.history.length > 0 
    ? user.history 
    : [];

  return (
    <DashboardCard
      title="History & Impact"
      description="Areas you visited and completion status"
      icon={History}
      index={index}
    >
      <div style={{ marginTop: '20px' }}>
        {areas.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {areas.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + idx * 0.1 }}
                whileHover={{ x: 4 }}
                style={{
                  padding: '16px',
                  background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.08) 0%, rgba(10, 180, 150, 0.04) 100%)',
                  borderRadius: '12px',
                  border: '1px solid rgba(5, 150, 105, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                <div>
                  <p style={{
                    fontSize: '14px',
                    fontWeight: '700',
                    color: '#1f2937',
                    margin: '0 0 4px 0',
                  }}>
                    {item.location}
                  </p>
                  <p style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    margin: 0,
                  }}>
                    {item.date} • {item.type} ({item.amount} kg)
                  </p>
                </div>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                    boxShadow: '0 4px 12px rgba(5, 150, 105, 0.3)',
                  }}
                >
                  <CheckCircle size={22} color="white" strokeWidth={2.5} />
                </motion.div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              padding: '40px 20px',
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.05) 0%, rgba(10, 180, 150, 0.02) 100%)',
              borderRadius: '12px',
              border: '1px dashed rgba(5, 150, 105, 0.2)',
            }}
          >
            <Clock size={40} color="#cbd5e1" style={{ margin: '0 auto 12px' }} />
            <p style={{
              fontSize: '14px',
              color: '#64748b',
              fontWeight: '500',
              margin: 0,
            }}>
              No areas visited yet
            </p>
            <p style={{
              fontSize: '12px',
              color: '#94a3b8',
              margin: '8px 0 0 0',
            }}>
              Start disposing waste to see your history
            </p>
          </motion.div>
        )}
      </div>
    </DashboardCard>
  );
}
