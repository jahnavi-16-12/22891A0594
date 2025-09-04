// API service functions for URL shortener
import axios from 'axios';

// Hardcoded API credentials as per requirements
const API_CREDENTIALS = {
  clientID: "YOUR_CLIENT_ID", // Replace with your actual Client ID
  clientSecret: "YOUR_CLIENT_SECRET", // Replace with your actual Client Secret
  rollNo: "22891A0594", // Replace with your actual Roll Number
  name: "Guggilla Jahnavi Goud", // Replace with your actual Full Name
  email: "jahnavigoud16@gmail.com", // Replace with your actual Email
  accessCode: "YzuJeU"
};

const API_BASE_URL = 'http://20.244.56.144/evaluation-service';
let authToken = null;

// Get authentication token
export const getAuthToken = async () => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth`, {
      clientID: API_CREDENTIALS.clientID,
      clientSecret: API_CREDENTIALS.clientSecret,
      rollNo: API_CREDENTIALS.rollNo,
      name: API_CREDENTIALS.name,
      email: API_CREDENTIALS.email,
      accessCode: API_CREDENTIALS.accessCode
    });
    
    authToken = response.data.access_token;
    return authToken;
  } catch (error) {
    console.error('Authentication failed:', error);
    throw new Error('Failed to get authentication token');
  }
};

// Logging function as per requirements
export const Log = async (stack, level, pkg, message) => {
  try {
    if (!authToken) {
      await getAuthToken();
    }
    
    await axios.post(`${API_BASE_URL}/logs`, {
      stack,
      level,
      pkg,
      message
    }, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Logging failed:', error);
  }
};

// URL Shortening
export const shortenUrl = async (originalUrl, validityPeriod = 30, preferredShortcode = null) => {
  try {
    if (!authToken) {
      await getAuthToken();
    }
    
    const response = await axios.post(`${API_BASE_URL}/shorten`, {
      originalUrl,
      validityPeriod,
      preferredShortcode
    }, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      }
    });
    
    await Log('frontend', 'info', 'url-shortener', `URL shortened successfully: ${originalUrl}`);
    return response.data;
  } catch (error) {
    await Log('frontend', 'error', 'url-shortener', `Failed to shorten URL: ${error.message}`);
    throw new Error('Failed to shorten URL');
  }
};

// Get original URL for redirection
export const getOriginalUrl = async (shortcode) => {
  try {
    if (!authToken) {
      await getAuthToken();
    }
    
    const response = await axios.get(`${API_BASE_URL}/url/${shortcode}`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    
    await Log('frontend', 'info', 'url-redirect', `URL retrieved for redirection: ${shortcode}`);
    return response.data;
  } catch (error) {
    await Log('frontend', 'error', 'url-redirect', `Failed to get original URL: ${error.message}`);
    throw new Error('Failed to get original URL');
  }
};

// Get statistics
export const getStatistics = async () => {
  try {
    if (!authToken) {
      await getAuthToken();
    }
    
    const response = await axios.get(`${API_BASE_URL}/stats`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    
    await Log('frontend', 'info', 'statistics', 'Statistics retrieved successfully');
    return response.data;
  } catch (error) {
    await Log('frontend', 'error', 'statistics', `Failed to get statistics: ${error.message}`);
    throw new Error('Failed to get statistics');
  }
};

export default {
  getAuthToken,
  Log,
  shortenUrl,
  getOriginalUrl,
  getStatistics
};
