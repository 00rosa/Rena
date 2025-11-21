import { createNavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList } from './types';

// Tipar explícitamente la referencia de navegación
export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export function navigate<RouteName extends keyof RootStackParamList>(
  name: RouteName,
  params?: RootStackParamList[RouteName]
) {
  if (navigationRef.isReady()) {
    // Usar un approach más type-safe
    (navigationRef as any).navigate(name, params);
  }
}

export function reset<RouteName extends keyof RootStackParamList>(
  name: RouteName
) {
  if (navigationRef.isReady()) {
    navigationRef.reset({
      index: 0,
      routes: [{ name: name as any }], // Cast temporal para evitar el error
    });
  }
}