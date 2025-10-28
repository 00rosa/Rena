import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { categoriesService } from '../services/api';
import { setCategories, setLoading, setError } from '../store/slices/categoriesSlice';
import { Category } from '../types';

export const useCategories = () => {
  const dispatch = useDispatch<AppDispatch>();
  const categoriesState = useSelector((state: RootState) => state.categories);

  // Cargar todas las categorías
  const loadCategories = useCallback(async () => {
    try {
      dispatch(setLoading(true));
      const categories = await categoriesService.getAll();
      dispatch(setCategories(categories));
    } catch (error: any) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  // Obtener categoría por ID
  const getCategoryById = useCallback((id: string): Category | undefined => {
    return categoriesState.items.find(category => category.id === id);
  }, [categoriesState.items]);

  // Crear categoría (solo admin)
  const createCategory = async (categoryData: Omit<Category, 'id'>) => {
    try {
      dispatch(setLoading(true));
      // Implementar creación de categoría
      return { success: true };
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Error al crear categoría';
      dispatch(setError(errorMessage));
      return { success: false, error: errorMessage };
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  return {
    ...categoriesState,
    loadCategories,
    getCategoryById,
    createCategory,
  };
};