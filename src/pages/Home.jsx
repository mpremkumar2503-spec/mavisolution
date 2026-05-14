import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');

  return (
    <div className="home-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="navbar-content">
          <h1 className="logo">Mavi Solution</h1>
          <div className="nav-buttons">
            {isLoggedIn ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="btn btn-primary"
              >
                Dashboard
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="btn btn-secondary"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate('/signup')}
                  className="btn btn-primary"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h2>Secure Authentication & Data Management</h2>
          <p>
            Experience enterprise-grade security with our modern authentication platform.
            Built with React, Node.js, and MongoDB for reliable performance.
          </p>
          {!isLoggedIn && (
            <button
              onClick={() => navigate('/signup')}
              className="btn btn-primary btn-large"
            >
              Get Started Free
            </button>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Mavi Solution?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>🔐 Advanced Security</h3>
            <p>
              Military-grade encryption with bcrypt hashing and JWT tokens.
              Your data is protected with industry-standard security protocols.
            </p>
          </div>
          <div className="feature-card">
            <h3>📊 Smart Data Management</h3>
            <p>
              Efficient MongoDB integration for seamless data storage and retrieval.
              Real-time session tracking and user analytics.
            </p>
          </div>
          <div className="feature-card">
            <h3>⚡ Lightning Fast</h3>
            <p>
              Optimized React frontend with Vite for instant loading.
              Node.js backend ensures high-performance API responses.
            </p>
          </div>
          <div className="feature-card">
            <h3>🛡️ Privacy Focused</h3>
            <p>
              GDPR compliant with transparent data handling.
              Your personal information stays secure and private.
            </p>
          </div>
          <div className="feature-card">
            <h3>📱 Responsive Design</h3>
            <p>
              Beautiful, modern UI that works perfectly on all devices.
              Mobile-first approach with smooth animations.
            </p>
          </div>
          <div className="feature-card">
            <h3>🔄 Real-time Updates</h3>
            <p>
              Live session monitoring and instant notifications.
              Stay connected with real-time data synchronization.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isLoggedIn && (
        <section style={{
          background: 'var(--gradient-secondary)',
          padding: '4rem 2rem',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
              Ready to Get Started?
            </h2>
            <p style={{
              fontSize: '1.125rem',
              marginBottom: '2rem',
              opacity: '0.9'
            }}>
              Join thousands of users who trust Mavi Solution for their authentication needs.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={() => navigate('/signup')}
                className="btn btn-primary btn-large"
                style={{ background: 'white', color: 'var(--primary-color)' }}
              >
                Create Free Account
              </button>
              <button
                onClick={() => navigate('/login')}
                className="btn btn-secondary"
                style={{ borderColor: 'white', color: 'white' }}
              >
                Sign In
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024 Mavi Solution. Built with ❤️ using React & Node.js</p>
      </footer>
    </div>
  );
}

export default Home;
