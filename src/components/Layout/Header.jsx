import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="header">
      <div className="container">
        <h1 className="logo">TicketFlow</h1>
        <nav className="nav">
          {user ? (
            <>
              <span>Welcome, {user.name}</span>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <Link to="/tickets" className="nav-link">Tickets</Link>
              <button onClick={handleLogout} className="btn-secondary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="nav-link">Login</Link>
              <Link to="/auth/signup" className="btn-primary">Get Started</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;