import { StackNavigationProp } from '@react-navigation/stack';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Main: undefined;
  Home: undefined;
  ProductDetail: { productId: string };
  Profile: undefined;
  MyProducts: undefined;
  AddProduct: undefined;
  EditProduct: { productId: string };
  Favorites: undefined;
  Settings: undefined;
};

// Tipos para useNavigation
export type ProductDetailScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'ProductDetail'
>;

export type FavoritesScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Favorites'
>;

// Re-exportar para fácil acceso
export type { StackNavigationProp };