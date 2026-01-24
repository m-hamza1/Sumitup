// Session management utilities
export const auth = {
  // Check if user is logged in
  isAuthenticated: () => {
    return localStorage.getItem('user') !== null;
  },

  // Get current user data
  getUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Login user
  login: (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    try {
      window.dispatchEvent(new Event('authChange'));
    } catch (e) {}
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('user');
    try {
      window.dispatchEvent(new Event('authChange'));
    } catch (e) {}
  },

  // Get auth token (if you implement JWT later)
  getToken: () => {
    return localStorage.getItem('token');
  },

  // Set auth token
  setToken: (token) => {
    localStorage.setItem('token', token);
  }
};