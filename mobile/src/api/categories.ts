import apiClient from './client';
import {FurnitureItem} from './furniture';

export interface Category {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  furniture?: FurnitureItem[];
}

export const categoriesApi = {
  getAll: async (): Promise<Category[]> => {
    const response = await apiClient.get('/categories');
    return response.data;
  },

  getById: async (id: string): Promise<Category> => {
    const response = await apiClient.get(`/categories/${id}`);
    return response.data;
  },
};
