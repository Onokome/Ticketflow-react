import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  useEffect(() => {
    const initializeAuth = () => {
      try {
        const session = localStorage.getItem('ticketapp_session');
        if (session) {
          const userData = JSON.parse(session);
          // Check session expiration
          if (userData && userData.email && userData.expiresAt) {
            const isExpired = new Date() > new Date(userData.expiresAt);
            if (!isExpired) {
              setUser(userData);
            } else {
              localStorage.removeItem('ticketapp_session');
              addToast('Your session has expired — please log in again.', 'error');
            }
          } else {
            localStorage.removeItem('ticketapp_session');
            addToast('Invalid session — please log in again.', 'error');
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        localStorage.removeItem('ticketapp_session');
        addToast('Session error — please log in again.', 'error');
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, [addToast]);

  // Helper function to get users from localStorage
  const getUsers = () => {
    try {
      return JSON.parse(localStorage.getItem('ticketapp_users') || '[]');
    } catch (error) {
      console.error('Error reading users:', error);
      return [];
    }
  };

  const login = async (email, password) => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Validate inputs
      if (!email || !password) {
        throw new Error('Email and password are required');
      }

      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters');
      }

      // Check if user exists and password matches
      const users = getUsers();
      const user = users.find(u => u.email === email && u.password === password);
      
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Create session for valid user
      const userSession = {
        id: user.id,
        email: user.email,
        name: user.name,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
      };
      
      setUser(userSession);
      localStorage.setItem('ticketapp_session', JSON.stringify(userSession));
      addToast('Login successful!', 'success');
      return true;
    } catch (error) {
      console.error('Login error:', error);
      addToast(error.message || 'Login failed. Please try again.', 'error');
      return false;
    }
  };

  const signup = async (name, email, password) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Enhanced validation
      if (!name || !email || !password) {
        throw new Error('All fields are required');
      }

      if (name.trim().length < 2) {
        throw new Error('Name must be at least 2 characters');
      }

      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters long');
      }

      // Check if user already exists
      const users = getUsers();
      const userExists = users.find(u => u.email === email);
      
      if (userExists) {
        throw new Error('User with this email already exists');
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password: password // In real app, this would be hashed
      };

      // Save to users list
      const updatedUsers = [...users, newUser];
      localStorage.setItem('ticketapp_users', JSON.stringify(updatedUsers));

      // Create session
      const userSession = {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
      };
      
      setUser(userSession);
      localStorage.setItem('ticketapp_session', JSON.stringify(userSession));
      addToast('Account created successfully!', 'success');
      return true;
    } catch (error) {
      console.error('Signup error:', error);
      addToast(error.message || 'Signup failed. Please try again.', 'error');
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ticketapp_session');
    addToast('Logged out successfully', 'info');
  };

  const value = {
    user,
    login,
    signup,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};