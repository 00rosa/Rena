import apiClient from './apiClient';
import { User, UserProfile, UpdateProfileData } from '../../types';
import { endpoints } from '../../constants';

export const userService = {
  getProfile: async (): Promise<UserProfile> => {
    const response = await apiClient.get(endpoints.USERS.PROFILE);
    return response.data;
  },

  updateProfile: async (profileData: UpdateProfileData): Promise<UserProfile> => {
    const response = await apiClient.put(endpoints.USERS.PROFILE, profileData);
    return response.data;
  },

  getUserById: async (id: string): Promise<User> => {
    const response = await apiClient.get(endpoints.USERS.BY_ID(id));
    return response.data;
  },

  changePassword: async (passwordData: {
    currentPassword: string;
    newPassword: string;
  }): Promise<void> => {
    await apiClient.put('/users/change-password', passwordData);
  },

  uploadAvatar: async (imageFile: File): Promise<{ avatarUrl: string }> => {
    const formData = new FormData();
    formData.append('avatar', imageFile);
    
    const response = await apiClient.post('/users/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

export default userService;