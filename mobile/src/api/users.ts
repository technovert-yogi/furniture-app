import apiClient from './client';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export const usersApi = {
  getProfile: async (): Promise<UserProfile> => {
    const response = await apiClient.get('/users/profile');
    return response.data;
  },

  updateProfile: async (data: {
    fullName?: string;
    phone?: string;
    avatarUrl?: string;
  }): Promise<UserProfile> => {
    const response = await apiClient.patch('/users/profile', data);
    return response.data;
  },

  changePassword: async (
    oldPassword: string,
    newPassword: string,
  ): Promise<{message: string}> => {
    const response = await apiClient.patch('/users/change-password', {
      oldPassword,
      newPassword,
    });
    return response.data;
  },
};
