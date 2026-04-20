import React from 'react';
import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const stored = localStorage.getItem('auth');
const initialAuth = stored ? JSON.parse(stored) : { token: null, user: null };

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(initialAuth);

  const login = (payload) => {
    setAuth(payload);
    localStorage.setItem('auth', JSON.stringify(payload));
  };

  const logout = () => {
    const cleared = { token: null, user: null };
    setAuth(cleared);
    localStorage.setItem('auth', JSON.stringify(cleared));
  };

  const value = useMemo(() => ({ ...auth, login, logout }), [auth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
