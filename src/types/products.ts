import { User } from './auth';

export interface Product {
  id: string;
  userId: string;
  title: string;
  description: string;
  price: number;
  categoryId: string;
  size: string;
  condition: number;
  status: number;
  forSale: boolean;
  forRent: boolean;
  createdAt: string;
  updatedAt?: string;
  isActive: boolean;
  images?: ProductImage[];
  user?: User;
  category?: Category;
}

export interface ProductImage {
  id: string;
  productId: string;
  imageUrl: string;
  sortOrder: number;
  createdAt: string;
  updatedAt?: string;
  isActive: boolean;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt?: string;
  isActive: boolean;
  productCount?: number;
}

export interface ProductsState {
  items: Product[];
  featured: Product[];
  currentProduct: Product | null;
  loading: boolean;
  error: string | null;
  filters: ProductFilters;
  pagination: Pagination;
}

export interface ProductFilters {
  category?: string;
  condition?: string;
  priceRange: {
    min: number;
    max: number;
  };
  searchQuery: string;
  forSale?: boolean;
  forRent?: boolean;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface CreateProductData {
  title: string;
  description: string;
  price: number;
  categoryId: string;
  size: string;
  condition: number;
  forSale: boolean;
  forRent: boolean;
  images?: File[];
}

export interface UpdateProductData extends Partial<CreateProductData> {
  id: string;
}