import { useNavigation as useRNNavigation } from '@react-navigation/native';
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

export const useNavigation = () => {
  return useRNNavigation<StackNavigationProp<RootStackParamList>>();
};