// useAuth.ts - CORREGIDO
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { setCredentials, logout, setLoading, setError } from '../store/slices/authSlice';
import { LoginData, RegisterData, User } from '../types';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth);

  const login = async (credentials: LoginData) => {
    try {
      dispatch(setLoading(true));
      
      // Simular llamada a API
      const mockUser: User = {
        id: '1',
        email: credentials.email,
        name: 'Usuario Demo',
        phone: '+52 123 456 7890',
        createdAt: new Date().toISOString(),
        isActive: true,
        role: 'user'
      };

      const mockToken = 'mock-jwt-token-' + Date.now();
      
      dispatch(setCredentials({
        user: mockUser,
        token: mockToken
      }));

      // ✅ ELIMINADO: navigation.reset()
      // El AppNavigator detectará automáticamente el cambio de estado
      
      return { success: true };
    } catch (error: any) {
      const errorMessage = error.message || 'Error al iniciar sesión';
      dispatch(setError(errorMessage));
      return { 
        success: false, 
        error: errorMessage 
      };
    } finally {
      dispatch(setLoading(false));
    }
  };

  const register = async (userData: RegisterData) => {
    try {
      dispatch(setLoading(true));
      
      // Simular registro
      const mockUser: User = {
        id: '2',
        email: userData.email,
        name: userData.name,
        phone: userData.phone || '+52 123 456 7890',
        createdAt: new Date().toISOString(),
        isActive: true,
        role: 'user'
      };

      const mockToken = 'mock-jwt-token-' + Date.now();
      
      dispatch(setCredentials({
        user: mockUser,
        token: mockToken
      }));

      // ✅ ELIMINADO: navigation.reset()
      
      return { success: true };
    } catch (error: any) {
      const errorMessage = error.message || 'Error al registrarse';
      dispatch(setError(errorMessage));
      return { 
        success: false, 
        error: errorMessage 
      };
    } finally {
      dispatch(setLoading(false));
    }
  };

  const logoutUser = () => {
    dispatch(logout());
    // ✅ ELIMINADO: navigation.reset()
    // El AppNavigator detectará automáticamente el cambio de estado
  };

  const updateProfile = async (profileData: any) => {
    try {
      // Implementar actualización de perfil
      return { success: true };
    } catch (error: any) {
      return { 
        success: false, 
        error: error.message || 'Error al actualizar perfil' 
      };
    }
  };

  return {
    ...auth,
    login,
    register,
    logout: logoutUser,
    updateProfile,
  };
};