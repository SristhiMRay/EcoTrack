import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [confirmPasswordFocused, setConfirmPasswordFocused] = useState(false);

  const { signup, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const calculatePasswordStrength = (pwd) => {
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[a-z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[^A-Za-z0-9]/.test(pwd)) strength++;
    return Math.min(strength, 5);
  };

  const handlePasswordChange = (e) => {
    const pwd = e.target.value;
    setPassword(pwd);
    setPasswordStrength(calculatePasswordStrength(pwd));
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength <= 1) return '#ff6b6b';
    if (passwordStrength <= 2) return '#ffd699';
    if (passwordStrength <= 3) return '#ffd699';
    return '#6dd5a7';
  };

  const getPasswordStrengthLabel = () => {
    if (passwordStrength <= 1) return 'Weak';
    if (passwordStrength <= 2) return 'Fair';
    if (passwordStrength <= 3) return 'Good';
    return 'Strong';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      await signup(email, password, confirmPassword);
      
      setSuccessMessage('✓ Account created successfully! Redirecting to login...');
      
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err) {
      setError(err.message);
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
          {/* Animated Background Pattern */}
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
              <h2>Create Your Account</h2>
              <p>Join our community of eco-conscious students</p>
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
                    placeholder="Create a strong password"
                    value={password}
                    onChange={handlePasswordChange}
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

                {/* Password Strength Indicator */}
                {password && (
                  <div className="password-strength-premium">
                    <div className="password-strength-bars">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className="strength-bar"
                          style={{
                            backgroundColor: i < passwordStrength ? getPasswordStrengthColor() : '#e0e0e0',
                          }}
                        ></div>
                      ))}
                    </div>
                    <span className="password-strength-label" style={{ color: getPasswordStrengthColor() }}>
                      {getPasswordStrengthLabel()}
                    </span>
                  </div>
                )}
              </div>

              {/* Confirm Password Input */}
              <div className="form-group-premium">
                <div className="form-input-wrapper-premium">
                  <span className="form-input-icon">{confirmPassword === password && password ? '✓' : '✓'}</span>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    onFocus={() => setConfirmPasswordFocused(true)}
                    onBlur={() => setConfirmPasswordFocused(false)}
                    className={`form-input-premium ${confirmPasswordFocused ? 'focused' : ''} ${
                      confirmPassword && password && confirmPassword !== password ? 'error' : ''
                    }`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="form-input-toggle"
                  >
                    {showConfirmPassword ? '🙈' : '👁️'}
                  </button>
                </div>
                <label className="form-label-premium">Confirm Password</label>
                
                {/* Password Match Indicator */}
                {confirmPassword && password && (
                  <div style={{
                    fontSize: '12px',
                    marginTop: '6px',
                    color: confirmPassword === password ? '#6dd5a7' : '#ff6b6b',
                    fontWeight: '500',
                    transition: 'all 0.3s ease'
                  }}>
                    {confirmPassword === password ? (
                      <span>✓ Passwords match</span>
                    ) : (
                      <span>✕ Passwords do not match</span>
                    )}
                  </div>
                )}
              </div>

              {/* Terms & Privacy */}
              <div className="form-checkbox-premium">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  defaultChecked
                />
                <label htmlFor="terms">
                  I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>
                </label>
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
                    Creating Account...
                  </>
                ) : (
                  <>
                    <span>Get Started Now</span>
                    <span className="btn-arrow">→</span>
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="auth-divider-premium">
              <span>Already have an account?</span>
            </div>

            {/* Login Link */}
            <Link to="/login" className="btn-login-premium">
              <span>Sign In Instead</span>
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
