import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { BottomTabNavigator } from './BottomTabNavigator';
import {
  ProductDetailScreen,
  AddProductScreen,
  EditProductScreen
} from '../screens/main';

// ✅ Asegúrate de que ProductDetail esté en el Stack Navigator
export type MainStackParamList = {
  MainTabs: undefined;
  ProductDetail: { productId: string }; // ✅ Definido aquí
  AddProduct: undefined;
  EditProduct: { productId: string };
};

const Stack = createStackNavigator<MainStackParamList>();

export const MainNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="MainTabs"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={BottomTabNavigator}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: 'Detalle del Producto' }}
      />
      <Stack.Screen
        name="AddProduct"
        component={AddProductScreen}
        options={{ title: 'Agregar Producto' }}
      />
      <Stack.Screen
        name="EditProduct"
        component={EditProductScreen}
        options={{ title: 'Editar Producto' }}
      />
    </Stack.Navigator>
  );
};

export default MainNavigator;