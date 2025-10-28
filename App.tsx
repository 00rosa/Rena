import React from 'react';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { store } from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import { colors } from './src/constants';
import { ErrorBoundary } from './src/components/common/ErrorBoundary';

// Componente de fallback para errores
const ErrorFallback = ({ error, resetError }: { error: Error; resetError: () => void }) => {
  return (
    <div style={{ padding: 20, textAlign: 'center' }}>
      <h2>¡Algo salió mal!</h2>
      <p>{error.message}</p>
      <button onClick={resetError}>Reintentar</button>
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Provider store={store}>
        <NavigationContainer>
          <StatusBar style="dark" backgroundColor={colors.background} />
          <AppNavigator />
        </NavigationContainer>
      </Provider>
    </ErrorBoundary>
  );
}