import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { AuthNavigator } from './AuthNavigator';
import { MainNavigator } from './MainNavigator';

export const AppNavigator: React.FC = () => {
  // ✅ Asegurar que estamos accediendo correctamente al estado
  const authState = useSelector((state: RootState) => state.auth);
  const { isAuthenticated } = authState;

  console.log('Estado de autenticación:', isAuthenticated);
  
  return isAuthenticated ? <MainNavigator /> : <AuthNavigator />;
};

export default AppNavigator;