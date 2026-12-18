import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { authAdapter, RegisterPayload, AuthResponse } from '../services/authAdapter';

interface AuthContextType {
  user: User | null;
  role: UserRole;
  loginAs: (role: UserRole) => void;
  loginWithPassword: (email: string, pass: string) => Promise<AuthResponse>;
  sendOtp: (phone: string) => Promise<{ success: boolean; message: string; mockOtp: string }>;
  verifyOtp: (phone: string, otp: string) => Promise<AuthResponse>;
  register: (payload: RegisterPayload) => Promise<AuthResponse>;
  logout: () => void;
  updateUserProfile: (updates: Partial<User>) => void;
  isAuthenticated: boolean;
  isDemoMode: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => authAdapter.getCurrentUser());

  const role: UserRole = user ? user.role : 'guest';

  const loginAs = (targetRole: UserRole) => {
    const updated = authAdapter.switchRole(targetRole);
    setUser(updated);
  };

  const loginWithPassword = async (email: string, pass: string) => {
    const res = await authAdapter.loginWithPassword(email, pass);
    if (res.success && res.user) {
      setUser(res.user);
    }
    return res;
  };

  const sendOtp = async (phone: string) => {
    return authAdapter.sendOtp(phone);
  };

  const verifyOtp = async (phone: string, otp: string) => {
    const res = await authAdapter.verifyOtp(phone, otp);
    if (res.success && res.user) {
      setUser(res.user);
    }
    return res;
  };

  const register = async (payload: RegisterPayload) => {
    const res = await authAdapter.register(payload);
    if (res.success && res.user) {
      setUser(res.user);
    }
    return res;
  };

  const logout = () => {
    authAdapter.logout();
    setUser(null);
  };

  const updateUserProfile = (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    try {
      localStorage.setItem('quantum_dairy_demo_auth_user', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        loginAs,
        loginWithPassword,
        sendOtp,
        verifyOtp,
        register,
        logout,
        updateUserProfile,
        isAuthenticated: !!user,
        isDemoMode: true,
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
