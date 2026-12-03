import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (login: string, password?: string) => Promise<boolean>;
  registerUser: (data: any) => Promise<boolean>;
  sendOtp: (phone: string) => Promise<{ success: boolean; dev_otp?: string; message: string }>;
  verifyOtp: (phone: string, otp: string, role?: UserRole) => Promise<boolean>;
  quickDemoLogin: (role: UserRole) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('deliverhire_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const refreshUser = async () => {
    if (!token) {
      setUser(null);
      setIsLoading(false);
      return;
    }
    try {
      const res = await api.getMe();
      if (res.success && res.user) {
        setUser(res.user);
      }
    } catch {
      // In case network or token error, keep local fallback user if present
      const savedUser = localStorage.getItem('lokaljobs_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, [token]);

  const login = async (loginStr: string, password?: string) => {
    setIsLoading(true);
    try {
      const res = await api.login({ login: loginStr, password });
      if (res.success && res.token) {
        localStorage.setItem('deliverhire_token', res.token);
        localStorage.setItem('lokaljobs_user', JSON.stringify(res.user));
        setToken(res.token);
        setUser(res.user);
        return true;
      }
      return false;
    } catch {
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const registerUser = async (data: any) => {
    setIsLoading(true);
    try {
      const res = await api.register(data);
      if (res.success && res.token) {
        localStorage.setItem('deliverhire_token', res.token);
        localStorage.setItem('lokaljobs_user', JSON.stringify(res.user));
        setToken(res.token);
        setUser(res.user);
        return true;
      }
      return false;
    } catch {
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const sendOtp = async (phone: string) => {
    return await api.sendOtp(phone);
  };

  const verifyOtp = async (phone: string, otp: string, role: UserRole = 'candidate') => {
    setIsLoading(true);
    try {
      const res = await api.verifyOtp(phone, otp, role);
      if (res.success && res.token) {
        localStorage.setItem('deliverhire_token', res.token);
        localStorage.setItem('lokaljobs_user', JSON.stringify(res.user));
        setToken(res.token);
        setUser(res.user);
        return true;
      }
      return false;
    } catch {
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const quickDemoLogin = async (demoRole: UserRole) => {
    setIsLoading(true);
    let email = 'rahul.delivery@gmail.com';
    if (demoRole === 'employer') {
      email = 'employer@quickexpress.com';
    } else if (demoRole === 'admin') {
      email = 'admin@deliverhire.com';
    }

    try {
      const res = await api.login({ login: email, password: 'password123' });
      if (res.success && res.token) {
        localStorage.setItem('deliverhire_token', res.token);
        localStorage.setItem('lokaljobs_user', JSON.stringify(res.user));
        setToken(res.token);
        setUser(res.user);
      }
    } catch {
      // Local fallback simulation
      const fallbackUser: User = {
        id: demoRole === 'admin' ? 1 : demoRole === 'employer' ? 2 : 3,
        name: demoRole === 'admin' ? 'System Administrator' : demoRole === 'employer' ? 'Vikram Sharma (QuickExpress)' : 'Rahul Verma (Delivery Rider)',
        email: email,
        phone: '9811223344',
        role: demoRole,
        is_verified: true,
        company: demoRole === 'employer' ? {
          id: 1,
          user_id: 2,
          company_name: 'QuickExpress Logistics',
          slug: 'quickexpress-logistics',
          industry: 'E-Commerce & Courier Delivery',
          city: 'Mumbai',
          state: 'Mumbai',
          active_jobs_count: 4,
          verification_status: 'verified',
        } : undefined,
      };
      localStorage.setItem('deliverhire_token', 'demo-token-' + demoRole);
      localStorage.setItem('lokaljobs_user', JSON.stringify(fallbackUser));
      setToken('demo-token-' + demoRole);
      setUser(fallbackUser);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('deliverhire_token');
    localStorage.removeItem('lokaljobs_user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || null,
        token,
        isAuthenticated: !!user,
        isLoading,
        login,
        registerUser,
        sendOtp,
        verifyOtp,
        quickDemoLogin,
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

