import apiClient, { ApiResponse } from './apiClient';
import { setToken, setUser, clearToken } from '../utils/auth';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'farmer' | 'buyer';
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  name: string;
  phone?: string;
  role: 'farmer' | 'buyer';
}

export interface AuthResponse {
  user: User;
  token: string;
}

export const login = async (email: string, password: string): Promise<AuthResponse> => {
  const response = await apiClient.post<ApiResponse<AuthResponse>>('/auth/login', { email, password });
  const { user, token } = response.data.data;
  
  // Store token and user data
  setToken(token);
  setUser(user);
  
  return { user, token };
};

export const register = async (userData: RegisterData): Promise<AuthResponse> => {
  const response = await apiClient.post<ApiResponse<AuthResponse>>('/auth/register', userData);
  const { user, token } = response.data.data;
  
  // Store token and user data
  setToken(token);
  setUser(user);
  
  return { user, token };
};

export const logout = async (): Promise<void> => {
  try {
    await apiClient.post('/auth/logout');
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    // Clear auth data regardless of API call success
    clearToken();
  }
};

export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const response = await apiClient.get<ApiResponse<User>>('/auth/me');
    return response.data.data;
  } catch (error) {
    return null;
  }
};
