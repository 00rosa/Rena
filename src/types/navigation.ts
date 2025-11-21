// src/types/navigation.ts
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainStackParamList = {
  MainTabs: undefined;
  ProductDetail: { productId: string };
  AddProduct: undefined;
  EditProduct: { productId: string };
  EditProfile: undefined;
  ChangePassword: undefined;
};

export type BottomTabParamList = {
  Home: undefined;
  MyProducts: undefined;
  Favorites: undefined;
  Profile: undefined;
};

// Tipo principal que une todos
export type RootStackParamList = AuthStackParamList & MainStackParamList & {
  // Puedes agregar otras rutas globales aquí si es necesario
};

// Extender el tipo por defecto
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}