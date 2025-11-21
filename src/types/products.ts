import { User } from './auth';

export interface Product {
  id: string;
  userId: string;
  title: string;
  description: string;
  price: number;
  categoryId: string;
  size: string;
  condition: number; // ✅ Mantener como number para consistencia
  status: number;
  forSale: boolean;
  forRent: boolean;
  createdAt: string;
  updatedAt?: string;
  isActive: boolean;
  images?: ProductImage[];
    user?: {
      id: string;
      name: string;
      email: string;
  };
    category?: {
      id: string;
      name: string;
  };
}

export interface ProductImage {
  id: string;
  productId: string;
  imageUrl: string; // ✅ Cambiado de image_url a imageUrl para consistencia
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
  // pagination: Pagination;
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

// export interface Pagination {
//   page: number;
//   limit: number;
//   total: number;
//   totalPages: number;
//   hasNext: boolean;
//   hasPrev: boolean;
// }

// En el mismo archivo o en src/types/products.ts
export interface CreateProductData {
  title: string;
  description: string;
  price: number;
  size: string;
  condition: number; // Tu formulario usa number
  categoryId: string;
  forSale?: boolean;
  forRent?: boolean;
  images?: ProductImage[]; // ✅ Coincide con lo que envías
}

export interface UpdateProductData extends CreateProductData {
  id: string;
}