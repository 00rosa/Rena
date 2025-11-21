// En tu archivo del slice (productsSlice.ts)
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Definir interfaces corregidas
interface PriceRange {
  min: number;
  max: number;
}

interface ProductFilters {
  searchQuery: string;
  priceRange: PriceRange;
}

interface PaginationState {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// ✅ INTERFAZ PRODUCT CORREGIDA
interface ProductImage {
  id?: string;
  imageUrl: string;
  sortOrder: number;
  productId?: string;
}

interface Product {
  id: string;
  user_id: string;
  title: string;
  description: string;
  price: number;
  category_id: string;
  size: string;
  condition: string; // ✅ Cambiado de number a string para coincidir con tu formulario
  for_sale: boolean;
  for_rent: boolean;
  created_at: string;
  status?: number; // ✅ Agregado: 1=activo, 2=inactivo, 3=vendido
  images?: ProductImage[]; // ✅ Cambiado de string[] a ProductImage[]
  // Campos opcionales para el formulario
  categoryId?: string; // ✅ Para compatibilidad con el formulario
}

interface ProductsState {
  items: Product[];
  featured: Product[];
  currentProduct: Product | null;
  loading: boolean;
  error: string | null;
  filters: ProductFilters;
  pagination: PaginationState;
}

const initialState: ProductsState = {
  items: [],
  featured: [],
  currentProduct: null,
  loading: false,
  error: null,
  filters: {
    searchQuery: '',
    priceRange: { min: 0, max: 10000 },
  },
  pagination: {
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false,
  },
};

// ... el resto del slice permanece igual

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
    },
    setFeaturedProducts: (state, action: PayloadAction<Product[]>) => {
      state.featured = action.payload;
    },
    setCurrentProduct: (state, action: PayloadAction<Product | null>) => {
      state.currentProduct = action.payload;
    },
    addProduct: (state, action: PayloadAction<Product>) => {
      state.items.unshift(action.payload);
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
      if (state.currentProduct?.id === action.payload.id) {
        state.currentProduct = action.payload;
      }
    },
    deleteProduct: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      if (state.currentProduct?.id === action.payload) {
        state.currentProduct = null;
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<ProductFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        searchQuery: '',
        priceRange: { min: 0, max: 10000 },
      };
    },
    setPagination: (state, action: PayloadAction<Partial<PaginationState>>) => {
      state.pagination = { 
        ...state.pagination, 
        ...action.payload 
      };
    },
    clearProducts: (state) => {
      state.items = [];
      state.featured = [];
      state.currentProduct = null;
    },
  },
});

export const {
  setProducts,
  setFeaturedProducts,
  setCurrentProduct,
  addProduct,
  updateProduct,
  deleteProduct,
  setLoading,
  setError,
  setFilters,
  clearFilters,
  setPagination,
  clearProducts,
} = productsSlice.actions;

export default productsSlice.reducer;