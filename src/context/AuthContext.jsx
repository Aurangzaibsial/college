import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('authToken') || null);
  const [role, setRole] = useState(localStorage.getItem('authRole') || null);

  useEffect(() => {
    if (token) {
      localStorage.setItem('authToken', token);
    } else {
      localStorage.removeItem('authToken');
    }
  }, [token]);

  useEffect(() => {
    if (role) {
      localStorage.setItem('authRole', role);
    } else {
      localStorage.removeItem('authRole');
    }
  }, [role]);

  function login(nextToken, nextUser) {
    setToken(nextToken);
    setUser(nextUser);
    setRole(nextUser?.role || null);
  }

  function logout() {
    setUser(null);
    setToken(null);
    setRole(null);
  }

  const value = useMemo(() => ({
    user,
    role,
    token,
    isAuthenticated: Boolean(token),
    login,
    logout
  }), [user, role, token]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}



