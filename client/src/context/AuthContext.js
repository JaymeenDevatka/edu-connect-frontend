import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Set auth token
  const setAuthToken = (token) => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('token', token);
      setToken(token);
    } else {
      delete axios.defaults.headers.common['Authorization'];
      localStorage.removeItem('token');
      setToken(null);
    }
  };

  // Login user
  const login = async (email, password) => {
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      setAuthToken(res.data.token);
      setUser({ userId: res.data.userId, role: res.data.role });
      return { success: true };
    } catch (error) {
      console.error(error);
      throw error.response?.data?.error || 'Login failed';
    }
  };

  // Register user
  const register = async (formData) => {
    try {
      const res = await axios.post('/api/auth/register', formData);
      setAuthToken(res.data.token);
      setUser({ userId: res.data.userId, role: formData.role || 'student' });
      return { success: true };
    } catch (error) {
      console.error(error);
      throw error.response?.data?.error || 'Registration failed';
    }
  };

  // Logout
  const logout = () => {
    setAuthToken(null);
    setUser(null);
  };

  // Load user on startup
  useEffect(() => {
    if (token) {
      setAuthToken(token);
      axios.get('/api/auth/me')
        .then(res => setUser(res.data))
        .catch(() => logout());
    }
  }, [token]);

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);