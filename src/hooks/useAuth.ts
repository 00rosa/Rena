import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { RootState, AppDispatch } from '../store';
import { setCredentials, logout, setLoading, setError } from '../store/slices/authSlice';
import { LoginData, RegisterData, User } from '../types';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation<any>();
  const auth = useSelector((state: RootState) => state.auth);

  const login = async (credentials: LoginData) => {
    try {
      dispatch(setLoading(true));
      
      // Simular llamada a API - reemplaza con tu backend real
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
      
      // ✅ Corregido: Pasar los parámetros correctos a setCredentials
      dispatch(setCredentials({
        user: mockUser,
        token: mockToken
      }));

      navigation.reset({
        index: 0,
        routes: [{ name: 'Main' }],
      });
      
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
      
      // Simular registro - reemplaza con tu backend real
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
      
      // ✅ Corregido: Pasar los parámetros correctos
      dispatch(setCredentials({
        user: mockUser,
        token: mockToken
      }));

      navigation.reset({
        index: 0,
        routes: [{ name: 'Main' }],
      });
      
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
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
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