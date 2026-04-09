import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from './Navbar';

export default function Layout({ children }) {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app">
      {/* Modern Navigation Bar */}
      <Navbar />

      {/* Page Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer id="contact" className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>EcoTrack</h4>
            <p>Making waste management easy for students everywhere. Find bins. Dispose responsibly.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/find-bin">Find Bin</Link></li>
              <li><Link to="/find-nearest">Nearest Bin</Link></li>
              {isAuthenticated && (
                <li><Link to="/dashboard">Dashboard</Link></li>
              )}
            </ul>
          </div>
          <div className="footer-section">
            <h4>Get in Touch</h4>
            <p>Email: <a href="mailto:sristhiray@gmail.com">sristhiray@gmail.com</a></p>
            <p>Phone: +91 9078943404</p>
            <p>Have a campus? Partner with us!</p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="https://twitter.com/ecotrack" target="_blank" rel="noopener noreferrer">Twitter</a>
              <a href="https://instagram.com/ecotrack" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://linkedin.com/company/ecotrack" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 EcoTrack. Making Campuses Cleaner, One Bin at a Time.</p>
        </div>
      </footer>
    </div>
  );
}
