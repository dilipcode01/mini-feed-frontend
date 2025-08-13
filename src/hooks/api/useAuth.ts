"use client";

import { useState, useCallback, useEffect } from 'react';
import { User, LoginRequest } from '@/interfaces/entities/User';
import { authApi } from '@/lib/api/auth';
import { useLocalStorage } from '@/hooks/common/useLocalStorage';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const [user, setUser] = useLocalStorage<User | null>('current-user', null);
  const [token, setToken] = useLocalStorage<string | null>('auth-token', null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    setLoading(false);
  }, []);

  const login = useCallback(async (loginData: LoginRequest) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await authApi.login(loginData);
      
      setUser(response.user);
      setToken(response.token);

      router.push('/feed');
      
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Login failed';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setUser, setToken]);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    setError(null);

    router.push('/login');
  }, [setUser, setToken]);

  const getAuthHeader = useCallback(() => {
    return token ? `Bearer ${token}` : '';
  }, [token]);

  return {
    user,
    token,
    loading,
    error,
    login,
    logout,
    getAuthHeader,
    isAuthenticated: !!user && !!token,
  };
}
