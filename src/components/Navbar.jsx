import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, User, Settings as SettingsIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/find-bin', label: 'Find Bin' },
    { path: '/find-nearest', label: 'Nearest Bin' },
    ...(isAuthenticated ? [{ path: '/dashboard', label: 'Dashboard' }] : []),
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <Logo />
            <span className="logo-text">EcoTrack</span>
          </Link>

          <div className="nav-menu-wrapper">
            <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
              {navItems.map((item) => (
                <li key={item.path} className="nav-item">
                  <Link
                    to={item.path}
                    className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="nav-auth">
            {isAuthenticated ? (
              <div className="nav-user-menu" ref={dropdownRef}>
                <button
                  className="nav-user-btn"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </button>
                {dropdownOpen && (
                  <div className="dropdown-menu dropdown-menu-animated">
                    <div className="dropdown-header">
                      <p className="dropdown-user-name">{user?.name || 'User'}</p>
                      <p className="dropdown-user-email">{user?.email || 'user@example.com'}</p>
                    </div>
                    <div className="dropdown-separator"></div>
                    <button
                      className="dropdown-item"
                      onClick={() => {
                        navigate('/profile');
                        setDropdownOpen(false);
                      }}
                    >
                      <User size={18} />
                      <span>Profile</span>
                    </button>
                    <button className="dropdown-item" onClick={() => {
                        navigate('/settings');
                        setDropdownOpen(false);
                      }}>
                      <SettingsIcon size={18} />
                      <span>Settings</span>
                    </button>
                    <div className="dropdown-separator"></div>
                    <button
                      className="dropdown-item logout-btn"
                      onClick={handleLogout}
                    >
                      <LogOut size={18} />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="nav-btn-secondary">
                  Login
                </Link>
                <Link to="/signup" className="nav-btn-primary">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            className={`nav-toggle ${mobileMenuOpen ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      <div className="nav-spacer" />
    </>
  );
}
