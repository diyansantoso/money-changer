
import { useState, useEffect, useCallback } from 'react';
import type { AuthHook } from '../types';

const AUTH_STORAGE_KEY = 'gtg-money-changer-auth';
const SESSION_STORAGE_KEY = 'gtg-is-authenticated';

export const useAuth = (): AuthHook => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for credentials in local storage on initial load
    try {
      const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
      if (!storedAuth) {
        // Set default credentials if none exist
        const defaultAuth = { user: 'admin', pass: 'password' };
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(defaultAuth));
      }

      // Check for an active session
      const sessionActive = sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (sessionActive === 'true') {
        setIsAuthenticated(true);
      }
    } catch (error) {
        console.error("Failed to interact with storage", error);
    }
  }, []);

  const login = useCallback((user: string, pass: string): boolean => {
    try {
        const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
        if (!storedAuth) return false;

        const { user: storedUser, pass: storedPass } = JSON.parse(storedAuth);
        if (user === storedUser && pass === storedPass) {
            setIsAuthenticated(true);
            sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
            return true;
        }
        return false;
    } catch (error) {
        console.error("Login failed", error);
        return false;
    }
  }, []);

  const logout = useCallback(() => {
    try {
        setIsAuthenticated(false);
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch (error) {
        console.error("Logout failed", error);
    }
  }, []);

  const updateCredentials = useCallback((user: string, pass: string): void => {
      try {
        const newAuth = { user, pass };
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newAuth));
      } catch (error) {
        console.error("Failed to update credentials", error);
      }
  }, []);

  const getCurrentUser = useCallback((): string => {
      try {
        const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
        if (storedAuth) {
            return JSON.parse(storedAuth).user;
        }
        return 'admin';
      } catch (error) {
          console.error("Failed to get current user", error);
          return 'admin';
      }
  }, []);

  return { isAuthenticated, login, logout, updateCredentials, getCurrentUser };
};
