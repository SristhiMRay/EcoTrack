import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validate email format
      if (!email.includes('@')) {
        setError('Please enter a valid email address');
        setLoading(false);
        return;
      }

      if (password.length < 6) {
        setError('Password must be at least 6 characters');
        setLoading(false);
        return;
      }

      await new Promise(resolve => setTimeout(resolve, 500));
      
      await login(email, password);
      setSuccessMessage('✓ Login successful! Redirecting...');
      
      const redirectPath = sessionStorage.getItem('redirectAfterLogin') || '/';
      sessionStorage.removeItem('redirectAfterLogin');
      
      setTimeout(() => {
        navigate(redirectPath);
      }, 1000);
    } catch (err) {
      // Convert Supabase error messages to user-friendly text
      let userMessage = err.message;
      
      if (err.message.includes('invalid_credentials')) {
        userMessage = 'Invalid email or password. Please try again.';
      } else if (err.message.includes('Email not confirmed')) {
        userMessage = 'Please confirm your email before logging in. Check your inbox.';
      } else if (err.message.includes('User not found')) {
        userMessage = 'This email is not registered. Please sign up first.';
      } else if (err.message.includes('Invalid login credentials')) {
        userMessage = 'Invalid email or password. Please check and try again.';
      }
      
      setError(userMessage);
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container-premium">
      {/* Animated Background Shapes */}
      <div className="auth-bg-blob auth-bg-blob-1"></div>
      <div className="auth-bg-blob auth-bg-blob-2"></div>
      <div className="auth-bg-blob auth-bg-blob-3"></div>

      <div className="auth-wrapper-premium">
        {/* Left Section - Enhanced Branding */}
        <div className="auth-left-premium">
          <div className="auth-left-bg"></div>

          <div className="auth-left-content">
            {/* Logo Section */}
            <div className="auth-brand-premium">
              <div className="auth-logo-container">
                <div className="auth-logo">🌱</div>
              </div>
              <h1>EcoTrack</h1>
              <p>Smart Waste Management for Everyone</p>
            </div>

            {/* Benefits Cards */}
            <div className="auth-benefits-premium">
              <div className="benefit-card-premium">
                <div className="benefit-card-icon">📍</div>
                <div className="benefit-card-content">
                  <h3>Find Bins Instantly</h3>
                  <p>Locate the nearest waste bin in seconds with real-time GPS</p>
                </div>
              </div>

              <div className="benefit-card-premium">
                <div className="benefit-card-icon">📊</div>
                <div className="benefit-card-content">
                  <h3>Track Your Impact</h3>
                  <p>Monitor your waste disposal and environmental contribution</p>
                </div>
              </div>

              <div className="benefit-card-premium">
                <div className="benefit-card-icon">�</div>
                <div className="benefit-card-content">
                  <h3>Make a Difference</h3>
                  <p>Join 10,000+ users building a cleaner planet</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Modern Form */}
        <div className="auth-right-premium">
          <div className="auth-card-premium">
            <div className="auth-form-header">
              <h2>Welcome Back</h2>
              <p>Login to your EcoTrack account</p>
            </div>

            {/* Success Message */}
            {successMessage && (
              <div className="alert-premium alert-success-premium">
                <span className="alert-icon">✓</span>
                {successMessage}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="alert-premium alert-error-premium">
                <span className="alert-icon">✕</span>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form-premium">
              {/* Email Input */}
              <div className="form-group-premium">
                <div className="form-input-wrapper-premium">
                  <span className="form-input-icon">📧</span>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setEmailFocused(true)}
                    onBlur={() => setEmailFocused(false)}
                    className={`form-input-premium ${emailFocused ? 'focused' : ''}`}
                    required
                  />
                </div>
                <label className="form-label-premium">Email Address</label>
              </div>

              {/* Password Input */}
              <div className="form-group-premium">
                <div className="form-input-wrapper-premium">
                  <span className="form-input-icon">🔒</span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                    className={`form-input-premium ${passwordFocused ? 'focused' : ''}`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="form-input-toggle"
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
                <label className="form-label-premium">Password</label>
              </div>

              {/* Remember Me */}
              <div className="form-checkbox-premium">
                <input
                  type="checkbox"
                  id="rememberMe"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <label htmlFor="rememberMe" style={{ margin: 0, cursor: 'pointer' }}>
                  Remember me for 30 days
                </label>
              </div>

              {/* Forgot Password Link */}
              <div style={{ textAlign: 'right', marginBottom: '20px' }}>
                <Link to="/forgot-password" style={{ 
                  color: '#2d7a7a', 
                  fontSize: '14px', 
                  fontWeight: '500',
                  textDecoration: 'none' 
                }}>
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="btn-signup-premium"
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Logging in...
                  </>
                ) : (
                  <>
                    <span>Login to EcoTrack</span>
                    <span className="btn-arrow">→</span>
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="auth-divider-premium">
              <span>Don't have an account?</span>
            </div>

            {/* Signup Link */}
            <Link to="/signup" className="btn-login-premium">
              <span>Create Account</span>
              <span>→</span>
            </Link>

            {/* Footer */}
            <div className="auth-form-footer">
              <p>🔒 We never share or sell your data</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
