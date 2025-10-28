import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Mock statistics
  const stats = [
    { label: 'Total Tickets', value: 24, color: '#2563eb' },
    { label: 'Open Tickets', value: 8, color: '#10b981' },
    { label: 'In Progress', value: 12, color: '#f59e0b' },
    { label: 'Resolved', value: 4, color: '#6b7280' }
  ];

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="container">
          <div className="header-content">
            <h1>Dashboard</h1>
            <div className="header-actions">
              <span>Welcome, {user?.name}</span>
              <button onClick={handleLogout} className="btn-secondaryt">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div 
                  className="stat-icon"
                  style={{ backgroundColor: stat.color }}
                ></div>
                <div className="stat-content">
                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="dashboard-actions">
            <Link to="/tickets" className="action-card">
              <h3>Manage Tickets</h3>
              <p>View, create, and manage support tickets</p>
              <span className="action-arrow">→</span>
            </Link>
            
            <div className="action-card">
              <h3>Analytics</h3>
              <p>View performance metrics and reports</p>
              <span className="action-arrow">→</span>
            </div>
            
            <div className="action-card">
              <h3>Team Settings</h3>
              <p>Manage team members and permissions</p>
              <span className="action-arrow">→</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;