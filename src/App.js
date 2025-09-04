import React, { useState, useEffect } from 'react';
import './index.css';
import Navbar from './components/navbar';
import { Routes, Route } from 'react-router-dom';
import URLShortenerPage from './components/URLShortenerPage';
import RedirectHandler from './components/RedirectHandler';
import { getAuthToken, Log } from './services/api';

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
    (async () => {
      try {
        const token = await getAuthToken();
        if (token) {
          localStorage.setItem('authToken', token);
          setAuthToken(token);
          setIsAuthenticated(true);
          await Log('frontend','info','boot','Fetched auth token successfully');
        }
      } catch (e) {
        console.error(e);
      }
    })();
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
        <Routes>
          <Route path="/" element={<URLShortenerPage />} />
          <Route path=":code" element={<RedirectHandler />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;