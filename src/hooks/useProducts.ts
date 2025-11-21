import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { productsService } from '../services/api';
import {
  setProducts,
  setFeaturedProducts,
  setCurrentProduct,
  addProduct,
  updateProduct,
  deleteProduct,
  setLoading,
  setError,
} from '../store/slices/productsSlice';
import { Product, ProductFilters, CreateProductData } from '../types';

export const useProducts = () => {
  const dispatch = useDispatch<AppDispatch>();
  const productsState = useSelector((state: RootState) => state.products);

  const [filters, setFilters] = useState<ProductFilters>({
    searchQuery: '',
    priceRange: { min: 0, max: 10000 },
  });

  // Cargar todos los productos
  const loadProducts = useCallback(async () => {
    try {
      dispatch(setLoading(true));
      const products = await productsService.getAll();
      dispatch(setProducts(products as any));
    } catch (error: any) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  // Cargar productos destacados
  const loadFeaturedProducts = useCallback(async () => {
    try {
      // Implementar lógica para productos destacados
      const featured = productsState.items.slice(0, 5); // Ejemplo simple
      dispatch(setFeaturedProducts(featured));
    } catch (error: any) {
      console.error('Error loading featured products:', error);
    }
  }, [dispatch, productsState.items]);

  // Cargar producto por ID
  const getProductById = useCallback(async (id: string): Promise<Product> => {
    try {
      dispatch(setLoading(true));
      const product = await productsService.getById(id);
      dispatch(setCurrentProduct(product as any));
      return product;
    } catch (error: any) {
      dispatch(setError(error.message));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  // Cargar productos por usuario
  const loadUserProducts = useCallback(async (userId: string) => {
    try {
      dispatch(setLoading(true));
      const products = await productsService.getByUser(userId);
      dispatch(setProducts(products as any));
    } catch (error: any) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  // Crear producto
  const createProduct = async (productData: CreateProductData) => {
    try {
      dispatch(setLoading(true));
      const newProduct = await productsService.create(productData);
      dispatch(addProduct(newProduct as any));
      return { success: true, product: newProduct };
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Error al crear producto';
      dispatch(setError(errorMessage));
      return { success: false, error: errorMessage };
    } finally {
      dispatch(setLoading(false));
    }
  };

  // Actualizar producto
  const updateProductItem = async (id: string, productData: Partial<Product>) => {
    try {
      dispatch(setLoading(true));
      const updatedProduct = await productsService.update(id, productData);
      dispatch(updateProduct(updatedProduct as any));
      return { success: true, product: updatedProduct };
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Error al actualizar producto';
      dispatch(setError(errorMessage));
      return { success: false, error: errorMessage };
    } finally {
      dispatch(setLoading(false));
    }
  };

  // Eliminar producto
  const removeProduct = async (id: string) => {
    try {
      dispatch(setLoading(true));
      await productsService.delete(id);
      dispatch(deleteProduct(id));
      return { success: true };
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Error al eliminar producto';
      dispatch(setError(errorMessage));
      return { success: false, error: errorMessage };
    } finally {
      dispatch(setLoading(false));
    }
  };

  // Buscar productos
  const searchProducts = useCallback(async (query: string) => {
    try {
      dispatch(setLoading(true));
      // Implementar búsqueda en el backend
      const filtered = productsState.items.filter(product =>
        product.title.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
      );
      dispatch(setProducts(filtered));
    } catch (error: any) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, productsState.items]);

  // Aplicar filtros
  const applyFilters = useCallback((newFilters: Partial<ProductFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  // Productos filtrados
  const filteredProducts = productsState.items.filter(product => {
    const matchesSearch = !filters.searchQuery ||
      product.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(filters.searchQuery.toLowerCase());

    const matchesPrice = product.price >= filters.priceRange.min &&
      product.price <= filters.priceRange.max;

    const matchesCategory = !filters.category || product.categoryId === filters.category;

    const matchesCondition = !filters.condition ||
      product.condition.toString() === filters.condition;

    return matchesSearch && matchesPrice && matchesCategory && matchesCondition;
  });

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return {
    ...productsState,
    products: filteredProducts,
    filters,
    loadProducts,
    loadFeaturedProducts,
    getProductById,
    loadUserProducts,
    createProduct,
    updateProduct: updateProductItem,
    deleteProduct: removeProduct,
    searchProducts,
    applyFilters,
  };
};