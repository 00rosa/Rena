import { Product } from './products';

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatarUrl?: string;
  createdAt: string;
  updatedAt?: string;
  lastLogin?: string;
  isActive: boolean;
  role: string;
  stats?: UserStats;
}

export interface UserStats {
  totalProducts: number;
  activeProducts: number;
  soldProducts: number;
  rentedProducts: number;
  totalSales: number;
  totalRents: number;
}

export interface UserProductsState {
  products: Product[];
  loading: boolean;
  error: string | null;
  pagination: Pagination;
}

export interface UpdateProfileData {
  name?: string;
  email?: string;
  phone?: string;
  avatar?: File;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}