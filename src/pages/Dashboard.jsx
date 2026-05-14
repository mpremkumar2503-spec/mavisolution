import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Dashboard.css';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // Get user from localStorage
        const userData = localStorage.getItem('user');
        const token = localStorage.getItem('token');

        if (!userData || !token) {
          navigate('/login');
          return;
        }

        setUser(JSON.parse(userData));

        // Fetch active sessions from MongoDB
        const response = await axios.get('http://localhost:5000/api/auth/sessions', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setSessions(response.data.sessions || []);
      } catch (error) {
        console.error('Error fetching data:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('token');

      // Call logout endpoint to deactivate session in MongoDB
      await axios.post(
        'http://localhost:5000/api/auth/logout',
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/');
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="dashboard-container">
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <h2>Redirecting to login...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <button onClick={handleLogout} className="btn-logout">
          <span>🚪</span>
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        <div className="welcome-card">
          <h2>Welcome back, {user.name}!</h2>
          <p>Great to see you again. Here's your account overview and recent activity.</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👤</div>
            <div className="stat-value">{user.name.split(' ')[0]}</div>
            <div className="stat-label">Profile</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📧</div>
            <div className="stat-value">{user.email.split('@')[0]}</div>
            <div className="stat-label">Username</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🏠</div>
            <div className="stat-value">{user.address.split(' ')[0]}</div>
            <div className="stat-label">Location</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🔐</div>
            <div className="stat-value">{sessions.length}</div>
            <div className="stat-label">Active Sessions</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h3>Quick Actions</h3>
          <div className="quick-actions-grid">
            <button className="action-btn" onClick={() => alert('Profile update coming soon!')}>
              <div className="action-icon">✏️</div>
              <div className="action-label">Edit Profile</div>
            </button>
            <button className="action-btn" onClick={() => alert('Settings coming soon!')}>
              <div className="action-icon">⚙️</div>
              <div className="action-label">Settings</div>
            </button>
            <button className="action-btn" onClick={() => alert('Security settings coming soon!')}>
              <div className="action-icon">🛡️</div>
              <div className="action-label">Security</div>
            </button>
            <button className="action-btn" onClick={() => alert('Help & Support coming soon!')}>
              <div className="action-icon">❓</div>
              <div className="action-label">Help</div>
            </button>
          </div>
        </div>

        <div className="user-info-card">
          <h3>Account Details</h3>
          <div className="info-item">
            <label>Full Name</label>
            <p>{user.name}</p>
          </div>
          <div className="info-item">
            <label>Email Address</label>
            <p>{user.email}</p>
          </div>
          <div className="info-item">
            <label>Address</label>
            <p>{user.address}</p>
          </div>
          <div className="info-item">
            <label>Account Status</label>
            <p><span style={{ color: 'var(--success-color)', fontWeight: '600' }}>✓ Active</span></p>
          </div>
        </div>

        {sessions.length > 0 && (
          <div className="user-info-card">
            <h3>Active Sessions</h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {sessions.map((session, index) => (
                <div key={index} style={{
                  padding: '1rem',
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--border-radius-md)',
                  border: '1px solid var(--border-color)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <strong style={{ color: 'var(--primary-color)' }}>Session {index + 1}</strong>
                    <span style={{
                      padding: '0.25rem 0.5rem',
                      background: 'var(--success-color)',
                      color: 'white',
                      borderRadius: 'var(--border-radius-sm)',
                      fontSize: '0.75rem'
                    }}>Active</span>
                  </div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'grid', gap: '0.25rem' }}>
                    <div>📅 Created: {new Date(session.createdAt).toLocaleDateString()}</div>
                    <div>🌐 IP: {session.ipAddress || 'N/A'}</div>
                    <div>⏰ Expires: {new Date(session.expiresAt).toLocaleDateString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
