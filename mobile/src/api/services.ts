import apiClient from './client';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  price: number | null;
  duration: string | null;
  features: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const servicesApi = {
  getAll: async (): Promise<ServiceItem[]> => {
    const response = await apiClient.get('/services');
    return response.data;
  },

  getById: async (id: string): Promise<ServiceItem> => {
    const response = await apiClient.get(`/services/${id}`);
    return response.data;
  },
};
