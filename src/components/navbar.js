import React, { useState } from 'react';

const Navbar = ({ user, setUser, authToken, setAuthToken, isAuthenticated, setIsAuthenticated, authenticate, log }) => {
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [loginData, setLoginData] = useState({
    email: '',
    name: '',
    rollNumber: '',
    accessCode: '',
    clientId: '',
    clientSecret: ''
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    setUser(loginData);
    await authenticate();
    setIsAuthenticated(true);
    localStorage.setItem('authToken', authToken);
    setShowLoginForm(false);
    log('navbar', 'info', 'login', 'User logged in successfully');
  };

  const handleLogout = () => {
    setUser(null);
    setAuthToken(null);
    setIsAuthenticated(false);
    localStorage.removeItem('authToken');
    log('navbar', 'info', 'logout', 'User logged out');
  };

  const handleInputChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="container" style={{ padding: '0 1rem' }}>
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-blue-600">URL Shortener</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <span className="text-gray-700">Welcome, {user?.name || user?.email}</span>
                <button
                  onClick={handleLogout}
                  className="btn btn-danger"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => setShowLoginForm(true)}
                className="btn btn-primary"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 className="text-2xl font-bold mb-4">Login</h2>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={loginData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  value={loginData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Roll Number</label>
                <input
                  type="text"
                  name="rollNumber"
                  value={loginData.rollNumber}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Access Code</label>
                <input
                  type="text"
                  name="accessCode"
                  value={loginData.accessCode}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Client ID</label>
                <input
                  type="text"
                  name="clientId"
                  value={loginData.clientId}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Client Secret</label>
                <input
                  type="password"
                  name="clientSecret"
                  value={loginData.clientSecret}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="btn btn-primary flex-1"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setShowLoginForm(false)}
                  className="btn btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
