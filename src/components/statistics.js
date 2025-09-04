import React, { useState, useEffect } from 'react';

const Statistics = ({ authToken, API_BASE_URL, log }) => {
  const [stats, setStats] = useState({
    totalUrls: 0,
    totalClicks: 0,
    recentUrls: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStatistics();
  }, [authToken]);

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/stats`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch statistics');
      }

      const data = await response.json();
      setStats(data);
      log('statistics', 'info', 'fetch', 'Statistics fetched successfully');
    } catch (err) {
      setError(err.message);
      log('statistics', 'error', 'fetch', `Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Statistics</h2>
        <div className="flex justify-center items-center py-8">
          <div className="spinner"></div>
          <span className="ml-2 text-gray-600">Loading statistics...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Statistics</h2>
        <button
          onClick={fetchStatistics}
          className="btn btn-primary"
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-400 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">Total URLs</h3>
          <p style={{ fontSize: '1.875rem', fontWeight: '700', color: '#2563eb' }}>{stats.totalUrls}</p>
        </div>
        
        <div className="bg-green-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-green-800 mb-2">Total Clicks</h3>
          <p style={{ fontSize: '1.875rem', fontWeight: '700', color: '#059669' }}>{stats.totalClicks}</p>
        </div>
      </div>

      {/* Recent URLs */}
      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent URLs</h3>
        {stats.recentUrls && stats.recentUrls.length > 0 ? (
          <div className="space-y-3">
            {stats.recentUrls.map((url, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">Original URL:</p>
                    <p className="text-blue-600 break-all">{url.originalUrl}</p>
                  </div>
                  <span className="text-sm text-gray-500 ml-4">
                    {formatDate(url.createdAt)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Short URL:</p>
                    <p className="text-green-600 font-mono">{url.shortUrl}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Clicks:</p>
                    <p className="text-lg font-semibold text-gray-800">{url.clicks || 0}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p>No URLs shortened yet.</p>
            <p className="text-sm">Start by shortening your first URL above!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Statistics;
