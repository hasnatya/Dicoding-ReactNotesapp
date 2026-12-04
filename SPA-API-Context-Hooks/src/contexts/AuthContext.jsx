import { createContext, useContext, useEffect, useState } from 'react';
import {
  getAccessToken,
  getUserLogged,
  putAccessToken,
} from '../utils/network-data.js';

const AuthContext = createContext();

function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const token = getAccessToken();

      if (!token) {
        setAuthLoading(false);
        return;
      }

      const response = await getUserLogged();

      if (!response.error) {
        setAuthUser(response.data);
      } else {
        localStorage.removeItem('accessToken');
        setAuthUser(null);
      }

      setAuthLoading(false);
    };

    getUser();
  }, []);

  const login = (accessToken, user) => {
    putAccessToken(accessToken);
    setAuthUser(user);
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    setAuthUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        authUser,
        authLoading,
        isAuthenticated: Boolean(authUser),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  return useContext(AuthContext);
}

export { AuthProvider, useAuth };