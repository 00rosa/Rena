import React, { useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
} from 'react-native';
import { useProducts } from '../../hooks';
import { useNavigation } from '../../hooks/useNavigation'; // ✅ Hook personalizado
import { ProductCard } from '../../components/ui';
import { EmptyState } from '../../components/common';
import { colors } from '../../constants';

export const FavoritesScreen: React.FC = () => {
  const navigation = useNavigation(); // ✅ Navegación tipada
  const { products } = useProducts();
  const [favorites, setFavorites] = useState<string[]>([]);

  const favoriteProducts = products.filter(product => 
    favorites.includes(product.id)
  );

  const handleProductPress = (product: any) => {
    // ✅ CORRECTO - Sin errores de TypeScript
    navigation.navigate('ProductDetail', { productId: product.id });
  };

  const handleFavorite = (product: any) => {
    setFavorites(prev =>
      prev.includes(product.id)
        ? prev.filter(id => id !== product.id)
        : [...prev, product.id]
    );
  };

  if (favoriteProducts.length === 0) {
    return (
      <EmptyState
        icon="heart-outline"
        title="No tienes favoritos"
        message="Los productos que marques como favoritos aparecerán aquí."
      />
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favoriteProducts}
        renderItem={({ item }) => (
          <ProductCard
            product={item as any}
            onPress={handleProductPress}
            onFavorite={handleFavorite}
            isFavorite={true}
          />
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.productsList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  productsList: {
    padding: 8,
    paddingBottom: 20,
  },
});

export default FavoritesScreen;