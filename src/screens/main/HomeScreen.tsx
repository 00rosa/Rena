import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { useProducts, useCategories } from '../../hooks';
import { useNavigation } from '../../hooks/useNavigation'; // ✅ Hook personalizado
import { ProductCard, CategoryCard, SearchBar, FilterModal } from '../../components/ui';
import { LoadingSpinner, ErrorMessage, EmptyState } from '../../components/common';
import { colors } from '../../constants';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation(); // ✅ Navegación tipada
  const { products, loading, error, loadProducts, searchProducts } = useProducts();
  const { items: categories } = useCategories();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadProducts();
    setRefreshing(false);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      loadProducts();
    } else {
      searchProducts(query);
    }
  };

  const handleProductPress = (product: any) => {
    // ✅ CORRECTO - Sin 'as never'
    navigation.navigate('ProductDetail', { productId: product.id });
  };

  const handleCategoryPress = (category: any) => {
    console.log('Category pressed:', category);
  };

  const handleFavorite = (product: any) => {
    console.log('Favorite pressed:', product);
  };

  if (loading && !refreshing) {
    return <LoadingSpinner text="Cargando productos..." />;
  }

  if (error) {
    return (
      <ErrorMessage 
        message={error} 
        onRetry={loadProducts}
      />
    );
  }

  return (
    <View style={styles.container}>
      <SearchBar
        value={searchQuery}
        onChangeText={handleSearch}
        onFilterPress={() => setShowFilters(true)}
      />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Categorías</Text>
        <FlatList
          horizontal
          data={categories}
          renderItem={({ item }) => (
            <CategoryCard
              category={item}
              onPress={handleCategoryPress}
            />
          )}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Productos Destacados</Text>
        {products.length === 0 ? (
          <EmptyState
            icon="shirt-outline"
            title="No hay productos"
            message="No se encontraron productos para mostrar."
          />
        ) : (
          <FlatList
            data={products}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                onPress={handleProductPress}
                onFavorite={handleFavorite}
              />
            )}
            keyExtractor={(item) => item.id}
            numColumns={2}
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

      <FilterModal
        visible={showFilters}
        onClose={() => setShowFilters(false)}
        onApply={(filters) => {
          console.log('Filters applied:', filters);
          setShowFilters(false);
        }}
        categories={categories.map(cat => ({ label: cat.name, value: cat.id }))}
        conditions={[
          { label: 'Nuevo', value: '1' },
          { label: 'Como nuevo', value: '2' },
          { label: 'Bueno', value: '3' },
          { label: 'Regular', value: '4' },
          { label: 'Malo', value: '5' },
        ]}
        priceRange={{ min: 0, max: 10000 }}
        onPriceRangeChange={() => {}}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.dark,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  categoriesList: {
    paddingHorizontal: 12,
  },
  productsList: {
    paddingHorizontal: 8,
    paddingBottom: 20,
  },
});

export default HomeScreen;