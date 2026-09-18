import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  role: UserRole;
  token: string | null;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (payload: any) => Promise<void>;
  googleSignIn: () => Promise<void>;
  switchDemoRole: (role: UserRole) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo account credentials
const DEMO_ACCOUNTS: Record<UserRole, { email: string; pass: string }> = {
  CITIZEN: { email: 'aarav.sharma@gmail.com', pass: 'Password123!' },
  COLLECTOR: { email: 'collector.bikash@econepal.org', pass: 'Password123!' },
  ADMIN: { email: 'admin@econepal.gov.np', pass: 'Password123!' },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('econepal_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const refreshUser = async () => {
    try {
      if (!localStorage.getItem('econepal_token')) {
        // Auto sign-in as Citizen by default for instant interactive preview
        await switchDemoRole('CITIZEN');
        return;
      }
      const res = await api.getMe();
      setUser(res.user);
    } catch (err) {
      console.warn('Session expired, defaulting to Citizen demo mode:', err);
      await switchDemoRole('CITIZEN');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = async (email: string, pass: string) => {
    setIsLoading(true);
    try {
      const res = await api.login(email, pass);
      localStorage.setItem('econepal_token', res.token);
      setToken(res.token);
      setUser(res.user);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (payload: any) => {
    setIsLoading(true);
    try {
      const res = await api.register(payload);
      localStorage.setItem('econepal_token', res.token);
      setToken(res.token);
      setUser(res.user);
    } finally {
      setIsLoading(false);
    }
  };

  const googleSignIn = async () => {
    setIsLoading(true);
    try {
      const googleMock = {
        googleId: `g_${Date.now()}`,
        email: 'nepali.citizen@gmail.com',
        name: 'Milan Adhikari',
        avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
      };
      const res = await api.googleAuth(googleMock);
      localStorage.setItem('econepal_token', res.token);
      setToken(res.token);
      setUser(res.user);
    } finally {
      setIsLoading(false);
    }
  };

  const switchDemoRole = async (targetRole: UserRole) => {
    setIsLoading(true);
    try {
      const creds = DEMO_ACCOUNTS[targetRole];
      const res = await api.login(creds.email, creds.pass);
      localStorage.setItem('econepal_token', res.token);
      setToken(res.token);
      setUser(res.user);
    } catch (e) {
      console.error('Role switch failed:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('econepal_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || 'CITIZEN',
        token,
        isLoading,
        login,
        register,
        googleSignIn,
        switchDemoRole,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
