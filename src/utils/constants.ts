export const constants = {
  // Estados de producto
  PRODUCT_STATUS: {
    AVAILABLE: 1,
    RESERVED: 2,
    SOLD: 3,
    RENTED: 4,
    INACTIVE: 5,
  },

  // Condiciones de producto
  PRODUCT_CONDITION: {
    NEW: 1,
    LIKE_NEW: 2,
    GOOD: 3,
    FAIR: 4,
    POOR: 5,
  },

  // Tipos de transacción
  TRANSACTION_TYPES: {
    SALE: 'sale',
    RENT: 'rent',
  },

  // Roles de usuario
  USER_ROLES: {
    USER: 'user',
    ADMIN: 'admin',
    MODERATOR: 'moderator',
  },

  // Límites
  LIMITS: {
    MAX_PRODUCT_TITLE: 200,
    MAX_PRODUCT_DESCRIPTION: 2000,
    MAX_USER_NAME: 100,
    MAX_CATEGORY_NAME: 100,
    MAX_CATEGORY_DESCRIPTION: 500,
  },

  // Configuración de paginación
  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 20,
    MAX_LIMIT: 100,
  },
};

export default constants;