// API service functions for URL shortener
import axios from 'axios';

// Hardcoded API credentials as per requirements
const API_CREDENTIALS = {
  clientID: "68066ac9-ab47-4e61-8bfc-98b186cb5669", 
  clientSecret: "utbPUQNVRcYPsGWa", 
  rollNo: "22891A0594", 
  name: "Guggilla Jahnavi Goud", 
  email: "jahnavigoud16@gmail.com", 
  accessCode: "YzuJeU"
};

// Evaluation service (auth + logs) goes through CRA proxy
const API_BASE_URL = '/evaluation-service';
// URL service uses same-origin endpoints handled by your backend
const SHORTENER_BASE_URL = '';
let authToken = null;

// Get authentication token
export const getAuthToken = async () => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth`, API_CREDENTIALS);
    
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
    await axios.post(
      `${API_BASE_URL}/logs`,
      { stack, level, pkg, message },
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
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
    
    const response = await axios.post(
      `/shorten`,
      { originalUrl, validityPeriod, preferredShortcode },
      { headers: { Authorization: `Bearer ${authToken}` } }
    );
    
    await Log('frontend', 'info', 'url-shortener', `URL shortened successfully: ${originalUrl}`);
    return response.data;
  } catch (error) {
    const serverMsg = error?.response?.data?.message || error?.response?.data?.error || error?.message || 'Failed to shorten URL';
    await Log('frontend', 'error', 'url-shortener', `Failed to shorten URL: ${serverMsg}`);
    throw new Error(serverMsg);
  }
};

// Get original URL for redirection
export const getOriginalUrl = async (shortcode) => {
  try {
    if (!authToken) {
      await getAuthToken();
    }
    
    const response = await axios.get(`/url/${shortcode}`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    
    await Log('frontend', 'info', 'url-redirect', `URL retrieved for redirection: ${shortcode}`);
    return response.data;
  } catch (error) {
    const serverMsg = error?.response?.data?.message || error?.response?.data?.error || error?.message || 'Failed to get original URL';
    await Log('frontend', 'error', 'url-redirect', `Failed to get original URL: ${serverMsg}`);
    throw new Error(serverMsg);
  }
};

// Get statistics
export const getStatistics = async () => {
  try {
    if (!authToken) {
      await getAuthToken();
    }
    
    const response = await axios.get(`/stats`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    
    await Log('frontend', 'info', 'statistics', 'Statistics retrieved successfully');
    return response.data;
  } catch (error) {
    const serverMsg = error?.response?.data?.message || error?.response?.data?.error || error?.message || 'Failed to get statistics';
    await Log('frontend', 'error', 'statistics', `Failed to get statistics: ${serverMsg}`);
    throw new Error(serverMsg);
  }
};

export default {
  getAuthToken,
  Log,
  shortenUrl,
  getOriginalUrl,
  getStatistics
};
