import apiClient from './client';

export interface FurnitureItem {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  dimensions: string;
  material: string;
  categoryId: string;
  isFeatured: boolean;
  rating: number;
  createdAt: string;
  updatedAt: string;
  category?: {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
  };
}

export const furnitureApi = {
  getAll: async (params?: {
    categoryId?: string;
    search?: string;
    featured?: string;
  }): Promise<FurnitureItem[]> => {
    const response = await apiClient.get('/furniture', {params});
    return response.data;
  },

  getById: async (id: string): Promise<FurnitureItem> => {
    const response = await apiClient.get(`/furniture/${id}`);
    return response.data;
  },

  getFeatured: async (): Promise<FurnitureItem[]> => {
    const response = await apiClient.get('/furniture', {
      params: {featured: 'true'},
    });
    return response.data;
  },
};
