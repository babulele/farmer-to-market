import apiClient from './apiClient';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'farmer' | 'buyer' | 'admin';
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserData {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'farmer' | 'buyer' | 'admin';
  status?: 'active' | 'inactive' | 'suspended';
}

export interface UpdateUserData extends Partial<CreateUserData> {
  id: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface UserFilterParams {
  search?: string;
  role?: string;
  status?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
}

export const getUsers = async (params: UserFilterParams = {}): Promise<PaginatedResponse<User>> => {
  const response = await apiClient.get<PaginatedResponse<User>>('/users', { params });
  return response.data;
};

export const getUserById = async (id: string): Promise<User> => {
  const response = await apiClient.get<User>(`/users/${id}`);
  return response.data;
};

export const createUser = async (userData: CreateUserData): Promise<User> => {
  const response = await apiClient.post<User>('/users', userData);
  return response.data;
};

export const updateUser = async ({ id, ...userData }: UpdateUserData): Promise<User> => {
  const response = await apiClient.put<User>(`/users/${id}`, userData);
  return response.data;
};

export const deleteUser = async (id: string): Promise<void> => {
  await apiClient.delete(`/users/${id}`);
};

export const updateUserStatus = async (id: string, status: 'active' | 'inactive' | 'suspended'): Promise<User> => {
  const response = await apiClient.patch<User>(`/users/${id}/status`, { status });
  return response.data;
};
