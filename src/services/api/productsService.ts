import apiClient from './apiClient';
import { Product, CreateProductData } from '../../types';
import { endpoints } from '../../constants';

export const productsService = {
  getAll: async (): Promise<Product[]> => {
    const response = await apiClient.get(endpoints.PRODUCTS.BASE);
    return response.data;
  },

  getById: async (id: string): Promise<Product> => {
    const response = await apiClient.get(endpoints.PRODUCTS.BY_ID(id));
    return response.data;
  },

  getByUser: async (userId: string): Promise<Product[]> => {
    const response = await apiClient.get(endpoints.PRODUCTS.BY_USER(userId));
    return response.data;
  },

  create: async (productData: CreateProductData): Promise<Product> => {
    const response = await apiClient.post(endpoints.PRODUCTS.BASE, productData);
    return response.data;
  },

  update: async (id: string, productData: Partial<Product>): Promise<Product> => {
    const response = await apiClient.put(endpoints.PRODUCTS.BY_ID(id), productData);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(endpoints.PRODUCTS.BY_ID(id));
  },

  search: async (query: string): Promise<Product[]> => {
    const response = await apiClient.get(endpoints.PRODUCTS.SEARCH, {
      params: { q: query },
    });
    return response.data;
  },

  getByCategory: async (categoryId: string): Promise<Product[]> => {
    const response = await apiClient.get(endpoints.PRODUCTS.CATEGORY(categoryId));
    return response.data;
  },
};

export default productsService;