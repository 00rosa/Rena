import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useProducts, useCategories } from '../../hooks';
import { ProductForm, ProductFormData } from '../../components/forms';
import { LoadingSpinner, ErrorMessage } from '../../components/common';
import { colors } from '../../constants';

export const EditProductScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { productId } = route.params as { productId: string };
  const { getProductById, updateProduct, loading } = useProducts();
  const { items: categories } = useCategories();
  
  const [product, setProduct] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    try {
      const productData = await getProductById(productId);
      setProduct(productData);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSubmit = async (data: ProductFormData) => {
    const result = await updateProduct(productId, data);

    if (result.success) {
      Alert.alert(
        'Éxito',
        'Producto actualizado correctamente',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } else {
      Alert.alert('Error', result.error || 'Error al actualizar el producto');
    }
  };

  if (error) {
    return (
      <ErrorMessage 
        message={error} 
        onRetry={loadProduct}
      />
    );
  }

  if (!product) {
    return <LoadingSpinner text="Cargando producto..." />;
  }

  return (
    <ScrollView style={styles.container}>
      <ProductForm
        onSubmit={handleSubmit}
        loading={loading}
        initialData={product}
        categories={categories}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});

export default EditProductScreen;