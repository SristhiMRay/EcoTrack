import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleFindBin = () => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      navigate('/find-nearest');
    }
  };

  const handleGetStarted = () => {
    if (!isAuthenticated) {
      navigate('/signup');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="hero hero-home">
        <div className="hero-wrapper hero-home-wrapper">
          <div className="hero-content hero-content-home">
            <h1>Smarter Waste.<br />Cleaner Campus.</h1>
            <p className="description">
              Find the nearest bin instantly, earn rewards for waste disposal, and check bin status in real-time. EcoTrack makes proper waste management effortless.
            </p>
            <div className="cta-buttons">
              <button className="btn btn-primary" onClick={handleFindBin}>Find Nearest Bin →</button>
              <button className="btn btn-secondary" onClick={() => navigate('/how-it-works')}>▶ Learn How It Works</button>
            </div>
            
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="stat-number">🔍</div>
                <div className="stat-label">Smart Bin Locator - Find available waste bins nearest to you</div>
              </div>
              <div className="hero-stat">
                <div className="stat-number">📊</div>
                <div className="stat-label">Real-Time Monitoring - Track bin capacity and waste status</div>
              </div>
              <div className="hero-stat">
                <div className="stat-number">🌱</div>
                <div className="stat-label">Eco Impact - Monitor your contribution to campus sustainability</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About EcoTrack Section */}
      <section className="dashboard-section">
        <div className="dashboard-wrapper">
          <div className="section-header">
            <h2>What is EcoTrack?</h2>
            <p>Your smart companion for sustainable waste management</p>
          </div>

          <div className="stats-dashboard-full">
            <div className="about-ecotrack">
              <div className="about-card">
                <div className="about-icon">🌍</div>
                <h3>Smart Campus Solution</h3>
                <p>EcoTrack revolutionizes how students manage waste on campus. Never walk past the wrong bin again—our intelligent system guides you to the nearest waste disposal point in seconds.</p>
              </div>

              <div className="about-card">
                <div className="about-icon">📍</div>
                <h3>Real-Time Bin Tracking</h3>
                <p>See live updates on bin locations, capacity levels, and waste types across your campus. Make informed decisions about where to dispose of your waste with our real-time monitoring system.</p>
              </div>

              <div className="about-card">
                <div className="about-icon">♻️</div>
                <h3>Environmental Impact</h3>
                <p>Every proper waste disposal counts. Track your contribution to campus sustainability and see how your actions help reduce environmental impact and promote a greener campus community.</p>
              </div>

              <div className="about-card">
                <div className="about-icon">🚀</div>
                <h3>Easy to Use</h3>
                <p>With an intuitive interface and one-click bin search, EcoTrack makes responsible waste management effortless. Whether you're in the library, dining hall, or anywhere on campus, find the right bin instantly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <h2>Why Choose EcoTrack?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Find Nearby Bins</h3>
            <p>Instantly locate the nearest waste bins around you with real-time GPS tracking and distance information.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Real-Time Tracking</h3>
            <p>Get up-to-date information about bin locations, availability, and status across your campus or city.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🗺️</div>
            <h3>Interactive Map</h3>
            <p>View all bins on an intuitive map interface with turn-by-turn navigation to the nearest bin.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">♻️</div>
            <h3>Bin Categories</h3>
            <p>Find the right bin for different waste types - regular waste, recyclables, and organic waste.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Mobile Friendly</h3>
            <p>Use EcoTrack on any device with a responsive design optimized for quick and easy access.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌱</div>
            <h3>Keep Campus Clean</h3>
            <p>Play your part in maintaining a clean and healthy environment for the entire student community.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="about-content">
          <h2>About EcoTrack</h2>
          <p>
            EcoTrack is a smart waste management solution designed specifically for students. We recognized a common problem: 
            students generate waste throughout their day but often struggle to find nearby bins, leading to littering and environmental concerns on campuses.
          </p>
          <p>
            Our app solves this problem by providing real-time GPS tracking of waste bins across campus. Whether you're between classes, 
            at the library, or in the dining area, EcoTrack helps you find the nearest appropriate bin in seconds, promoting responsible waste disposal 
            and a cleaner, greener campus environment.
          </p>
        </div>
      </section>
    </>
  );
}
