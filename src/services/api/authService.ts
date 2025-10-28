import apiClient from './apiClient';
import { LoginData, RegisterData, AuthResponse, User } from '../../types';
import { endpoints } from '../../constants';

export const authService = {
  login: async (credentials: LoginData): Promise<AuthResponse> => {
    const response = await apiClient.post(endpoints.AUTH.LOGIN, credentials);
    return response.data;
  },

  register: async (userData: RegisterData): Promise<AuthResponse> => {
    const response = await apiClient.post(endpoints.AUTH.REGISTER, userData);
    return response.data;
  },

  getProfile: async (): Promise<User> => {
    const response = await apiClient.get(endpoints.AUTH.PROFILE);
    return response.data;
  },

  refreshToken: async (refreshToken: string): Promise<{ token: string; refreshToken: string }> => {
    const response = await apiClient.post(endpoints.AUTH.REFRESH_TOKEN, { refreshToken });
    return response.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post(endpoints.AUTH.LOGOUT);
  },

  updateProfile: async (profileData: Partial<User>): Promise<User> => {
    const response = await apiClient.put(endpoints.USERS.PROFILE, profileData);
    return response.data;
  },
};

export default authService;