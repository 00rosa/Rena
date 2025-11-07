// src/screens/MyProductsScreen.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useProducts, useAuth } from '../../hooks';
import { EmptyState } from '../../components/common/EmptyState';
import { ProductCard } from '../../components/ui';
import { LoadingSpinner, ErrorMessage, Button } from '../../components/common';
import { colors } from '../../constants';

export const MyProductsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user } = useAuth();
  const { products, loading, error, loadUserProducts, deleteProduct } = useProducts();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (user) {
      console.log('Cargando productos para usuario:', user.id);
      loadUserProducts(user.id);
    }
  }, [user]);

  const handleRefresh = async () => {
    if (!user) return;
    setRefreshing(true);
    await loadUserProducts(user.id);
    setRefreshing(false);
  };

  const handleAddProduct = () => {
    navigation.navigate('AddProduct' as never);
  };

  const handleEditProduct = (product: any) => {
    navigation.navigate('EditProduct', { productId: product.id });
  };

  const handleDeleteProduct = async (product: any) => {
    Alert.alert(
      'Eliminar Producto',
      `¿Estás seguro de que deseas eliminar "${product.title}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            const result = await deleteProduct(product.id);
            if (result.success) {
              Alert.alert('Éxito', 'Producto eliminado correctamente');
              // Recargar productos después de eliminar
              if (user) {
                loadUserProducts(user.id);
              }
            } else {
              Alert.alert('Error', result.error || 'Error al eliminar producto');
            }
          },
        },
      ]
    );
  };

  const handleProductPress = (product: any) => {
    navigation.navigate('ProductDetail', { productId: product.id });
  };

  if (loading && !refreshing) {
    return <LoadingSpinner text="Cargando tus productos..." />;
  }

  if (error) {
    return (
      <ErrorMessage 
        message={error} 
        onRetry={() => user && loadUserProducts(user.id)}
      />
    );
  }

  return (
    <View style={styles.container}>
      {/* Header con estadísticas */}
      <View style={styles.header}>
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{products.length}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {products.filter(p => p.status === 1).length}
            </Text>
            <Text style={styles.statLabel}>Activos</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {products.filter(p => p.status === 3).length}
            </Text>
            <Text style={styles.statLabel}>Vendidos</Text>
          </View>
        </View>

        <Button
          title="Agregar Producto"
          onPress={handleAddProduct}
          icon="add"
        />
      </View>

      {/* Lista de productos */}
      {products.length === 0 ? (
        <EmptyState
          icon="shirt-outline"
          title="No tienes productos"
          message="Comienza agregando tu primer producto para vender o rentar."
          actionText="Agregar Producto"
          onAction={handleAddProduct}
        />
      ) : (
        <FlatList
          data={products}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={handleProductPress}
              showActions
              onEdit={handleEditProduct}
              onDelete={handleDeleteProduct}
            />
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.productsList}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[colors.primary]}
            />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.white,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 4,
  },
  productsList: {
    padding: 8,
  },
});

export default MyProductsScreen;