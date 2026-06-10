import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const stored = localStorage.getItem('portfolioAuth');
    return stored ? JSON.parse(stored) : { token: null };
  });

  useEffect(() => {
    localStorage.setItem('portfolioAuth', JSON.stringify(auth));
  }, [auth]);

  const login = (data) => setAuth(data);
  const logout = () => setAuth({ token: null });

  return <AuthContext.Provider value={{ auth, login, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
