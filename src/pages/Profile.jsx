import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user, updateProfilePicture } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [uploadLoading, setUploadLoading] = useState(false);

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    setUploadLoading(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageBase64 = e.target?.result;
      updateProfilePicture(imageBase64);
      setUploadLoading(false);
    };
    reader.onerror = () => {
      alert('Error reading file');
      setUploadLoading(false);
    };
    reader.readAsDataURL(file);
  };

  const stats = {
    totalDisposals: user?.history?.length || 0,
    joinDate: new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
  };

  const wasteStats = {};
  if (user?.history) {
    user.history.forEach(entry => {
      wasteStats[entry.type] = (wasteStats[entry.type] || 0) + 1;
    });
  }

  return (
    <div style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 50%, #e0f2fe 100%)', minHeight: 'calc(100vh - 70px)', padding: '40px 20px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'transparent',
            border: 'none',
            color: '#059669',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            marginBottom: '32px',
            padding: '8px 12px',
            borderRadius: '8px',
            transition: 'background 0.3s ease',
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(5, 150, 105, 0.1)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
        >
          <ArrowLeft size={18} />
          Back
        </motion.button>

        {/* Profile Header Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            padding: '40px 32px',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 253, 244, 0.95) 100%)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            border: '1px solid rgba(5, 150, 105, 0.2)',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05), 0 0 40px rgba(5, 150, 105, 0.08)',
            marginBottom: '32px',
          }}
        >
          {/* Avatar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '32px' }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              style={{
                position: 'relative',
                width: '100px',
                height: '100px',
                borderRadius: '50%',
              }}
            >
              {/* Avatar Image or Fallback */}
              <div
                style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  background: user?.profilePicture
                    ? `url(${user.profilePicture})`
                    : 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  display: user?.profilePicture ? 'none' : 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '44px',
                  fontWeight: '800',
                  color: 'white',
                  boxShadow: '0 4px 12px rgba(5, 150, 105, 0.3)',
                }}
              >
                {!user?.profilePicture && (user?.name?.charAt(0).toUpperCase() || 'U')}
              </div>

              {/* Profile Picture */}
              {user?.profilePicture && (
                <img
                  src={user.profilePicture}
                  alt="Profile"
                  style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    boxShadow: '0 4px 12px rgba(5, 150, 105, 0.3)',
                  }}
                />
              )}

              {/* Upload Button Overlay */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadLoading}
                style={{
                  position: 'absolute',
                  bottom: '0',
                  right: '0',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                  border: '3px solid white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: uploadLoading ? 'not-allowed' : 'pointer',
                  boxShadow: '0 4px 12px rgba(5, 150, 105, 0.3)',
                  opacity: uploadLoading ? 0.7 : 1,
                  transition: 'all 0.3s ease',
                }}
                title="Change profile picture"
              >
                <Camera size={18} color="white" fill="white" />
              </motion.button>
            </motion.div>

            <div>
              <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#1f2937', margin: '0 0 8px 0' }}>
                {user?.name || 'User'}
              </h1>
              <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
                👤 {user?.email || 'No email'}
              </p>
            </div>
          </div>

          {/* Divider */}
          <hr style={{ border: 'none', borderTop: '1px solid rgba(5, 150, 105, 0.1)', margin: '24px 0' }} />

          {/* Profile Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', color: '#6b7280', fontWeight: '600', textTransform: 'uppercase' }}>
                📅 Member Since
              </span>
              <span style={{ fontSize: '14px', color: '#1f2937', fontWeight: '700' }}>
                {stats.joinDate}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', color: '#6b7280', fontWeight: '600', textTransform: 'uppercase' }}>
                ♻️ Total Disposals
              </span>
              <span style={{ fontSize: '14px', color: '#1f2937', fontWeight: '700' }}>
                {stats.totalDisposals}
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Waste Type Breakdown */}
        {Object.keys(wasteStats).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{
              padding: '32px',
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 253, 244, 0.95) 100%)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              border: '1px solid rgba(5, 150, 105, 0.2)',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05), 0 0 40px rgba(5, 150, 105, 0.08)',
              marginBottom: '32px',
            }}
          >
            <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#1f2937', margin: '0 0 24px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
              📊 Your Waste Distribution
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {Object.entries(wasteStats).map(([type, count], idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + idx * 0.05 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
                >
                  <span style={{ fontSize: '18px', minWidth: '24px' }}>
                    {type === 'Plastic' && '♻️'}
                    {type === 'Paper' && '📄'}
                    {type === 'Glass' && '🍾'}
                    {type === 'Metal' && '🥫'}
                    {type === 'Organic' && '🍎'}
                    {type === 'Other' && '🗑️'}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>{type}</span>
                      <span style={{ fontSize: '13px', fontWeight: '700', color: '#1f2937' }}>
                        {count} {count === 1 ? 'item' : 'items'}
                      </span>
                    </div>
                    <div style={{ height: '8px', background: 'rgba(5, 150, 105, 0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(count / stats.totalDisposals) * 100}%` }}
                        transition={{ delay: 0.6 + idx * 0.05, duration: 0.6 }}
                        style={{
                          height: '100%',
                          background: ['#10b981', '#14b8a6', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6'][idx % 6],
                        }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Account Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            padding: '32px',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 253, 244, 0.95) 100%)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            border: '1px solid rgba(5, 150, 105, 0.2)',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05), 0 0 40px rgba(5, 150, 105, 0.08)',
          }}
        >
          <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#1f2937', margin: '0 0 24px 0' }}>
            🔐 Account Information
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              padding: '16px',
              background: 'rgba(5, 150, 105, 0.05)',
              borderRadius: '12px',
              border: '1px solid rgba(5, 150, 105, 0.15)',
            }}>
              <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 4px 0', textTransform: 'uppercase', fontWeight: '600' }}>
                Email Address
              </p>
              <p style={{ fontSize: '14px', color: '#1f2937', margin: 0, fontWeight: '600' }}>
                {user?.email || 'Not available'}
              </p>
            </div>
            <div style={{
              padding: '16px',
              background: 'rgba(5, 150, 105, 0.05)',
              borderRadius: '12px',
              border: '1px solid rgba(5, 150, 105, 0.15)',
            }}>
              <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 4px 0', textTransform: 'uppercase', fontWeight: '600' }}>
                Account Status
              </p>
              <p style={{ fontSize: '14px', color: '#059669', margin: 0, fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
                ✓ Active
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
