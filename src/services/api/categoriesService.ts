import apiClient from './apiClient';
import { Category } from '../../types';
import { endpoints } from '../../constants';

export const categoriesService = {
  getAll: async (): Promise<Category[]> => {
    const response = await apiClient.get(endpoints.CATEGORIES.BASE);
    return response.data;
  },

  getById: async (id: string): Promise<Category> => {
    const response = await apiClient.get(endpoints.CATEGORIES.BY_ID(id));
    return response.data;
  },

  create: async (categoryData: Omit<Category, 'id'>): Promise<Category> => {
    const response = await apiClient.post(endpoints.CATEGORIES.BASE, categoryData);
    return response.data;
  },

  update: async (id: string, categoryData: Partial<Category>): Promise<Category> => {
    const response = await apiClient.put(endpoints.CATEGORIES.BY_ID(id), categoryData);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(endpoints.CATEGORIES.BY_ID(id));
  },
};

export default categoriesService;