import { Product } from './products';
import { Pagination } from './common'; // ✅ Importar Pagination de common

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  phone?: string;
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
  pagination: Pagination; // ✅ Usando el tipo importado
}

export interface UpdateProfileData {
  name?: string;
  email?: string;
  phone?: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}