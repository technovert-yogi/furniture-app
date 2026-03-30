import apiClient from './client';

export interface LoginResponse {
  accessToken: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    phone: string | null;
    avatarUrl: string | null;
  };
}

export const authApi = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await apiClient.post('/auth/login', {email, password});
    return response.data;
  },

  register: async (
    fullName: string,
    email: string,
    password: string,
  ): Promise<{message: string}> => {
    const response = await apiClient.post('/auth/register', {
      fullName,
      email,
      password,
    });
    return response.data;
  },

  forgotPassword: async (email: string): Promise<{message: string}> => {
    const response = await apiClient.post('/auth/forgot-password', {email});
    return response.data;
  },

  resetPassword: async (
    email: string,
    code: string,
    newPassword: string,
  ): Promise<{message: string}> => {
    const response = await apiClient.post('/auth/reset-password', {
      email,
      code,
      newPassword,
    });
    return response.data;
  },
};
