export const config = {
  API_BASE_URL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api',
  APP_NAME: 'Rena',
  APP_VERSION: '1.0.0',
  // Tiempos de espera
  REQUEST_TIMEOUT: 10000,
  // Límites
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_IMAGES_PER_PRODUCT: 5,
  // Configuración de paginación
  ITEMS_PER_PAGE: 20,
};

export default config;