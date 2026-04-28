import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Roles: 'ADMIN', 'INSTRUCTOR', 'STUDENT', 'CONTENT_CREATOR', null (logged out)
  const [user, setUser] = useState({ id: null, role: null, name: 'Guest' });

  const login = (id, role, name) => {
    console.log('AuthContext.login called with id:', id, 'role:', role, 'name:', name);
    setUser({ id, role, name });
  };

  const logout = () => {
    console.log('AuthContext.logout called');
    setUser({ role: null, name: 'Guest' });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
