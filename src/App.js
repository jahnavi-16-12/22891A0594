import React, { useState, useEffect } from 'react';
import './index.css';
import Navbar from './components/navbar';
import UrlShortener from './components/url_shortener';
import Statistics from './components/statistics';

// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001';

function App() {
  const [user, setUser] = useState(null);
  const [authToken, setAuthToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Authentication
  const authenticate = async () => {
    if (!user || !authToken) return;
    
    try {
      const authData = {
        email: user.email,
        name: user.name,
        rollNumber: user.rollNumber,
        accessCode: user.accessCode,
        clientId: user.clientId,
        clientSecret: user.clientSecret
      };
      
      const response = await fetch(`${API_BASE_URL}/auth`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(authData)
      });
      const data = await response.json();
      setAuthToken(data.access_token);
      console.log('Authentication successful');
      return data.access_token;
    } catch (error) {
      console.error('Authentication failed:', error);
    }
  };

  // Logging utility
  const log = (component, level, action, message) => {
    console.log(`[${component}] ${level.toUpperCase()}: ${action} - ${message}`);
  };

  useEffect(() => {
    // Check for existing authentication
    const token = localStorage.getItem('authToken');
    if (token) {
      setAuthToken(token);
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        user={user}
        setUser={setUser}
        authToken={authToken}
        setAuthToken={setAuthToken}
        isAuthenticated={isAuthenticated}
        setIsAuthenticated={setIsAuthenticated}
        authenticate={authenticate}
        log={log}
      />
      
      <main className="container" style={{ padding: '2rem 1rem' }}>
        {isAuthenticated ? (
          <>
            <UrlShortener 
              authToken={authToken}
              API_BASE_URL={API_BASE_URL}
              log={log}
            />
            <Statistics 
              authToken={authToken}
              API_BASE_URL={API_BASE_URL}
              log={log}
            />
          </>
        ) : (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Welcome to URL Shortener
            </h2>
            <p className="text-gray-600">
              Please log in to start shortening URLs
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;