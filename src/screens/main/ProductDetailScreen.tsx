import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useProducts } from '../../hooks';
import { Button, LoadingSpinner, ErrorMessage, EmptyState } from '../../components/common';
import { colors } from '../../constants';
import { formatters } from '../../utils';

export const ProductDetailScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { productId } = route.params as { productId: string };
  const { getProductById } = useProducts();
  
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const productData = await getProductById(productId);
      setProduct(productData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleContactSeller = () => {
    Alert.alert(
      'Contactar Vendedor',
      `¿Deseas contactar a ${product?.user?.name}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Contactar', onPress: () => console.log('Contact seller') },
      ]
    );
  };

  const handleFavorite = () => {
    // Implementar favoritos
    console.log('Add to favorites');
  };

  const getConditionText = (condition: number) => {
    const conditions = ['Nuevo', 'Como nuevo', 'Bueno', 'Regular', 'Malo'];
    return conditions[condition - 1] || 'Desconocido';
  };

  if (loading) {
    return <LoadingSpinner text="Cargando producto..." />;
  }

  if (error) {
    return (
      <ErrorMessage 
        message={error} 
        onRetry={loadProduct}
      />
    );
  }

  if (!product) {
    return (
      <EmptyState
        icon="alert-circle-outline"
        title="Producto no encontrado"
        message="El producto que buscas no existe o ha sido eliminado."
      />
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Galería de imágenes */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.images?.[currentImageIndex]?.imageUrl || 'https://via.placeholder.com/300' }}
          style={styles.mainImage}
        />
        {product.images && product.images.length > 1 && (
          <ScrollView horizontal style={styles.thumbnails}>
            {product.images.map((image: any, index: number) => (
              <TouchableOpacity
                key={image.id}
                onPress={() => setCurrentImageIndex(index)}
              >
                <Image
                  source={{ uri: image.imageUrl }}
                  style={[
                    styles.thumbnail,
                    index === currentImageIndex && styles.thumbnailActive,
                  ]}
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>

      {/* Información del producto */}
      <View style={styles.content}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>{formatters.formatCurrency(product.price)}</Text>

        {/* Detalles */}
        <View style={styles.details}>
          <View style={styles.detailItem}>
            <Ionicons name="shirt-outline" size={20} color={colors.gray} />
            <Text style={styles.detailText}>Talla: {product.size}</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="ribbon-outline" size={20} color={colors.gray} />
            <Text style={styles.detailText}>
              Condición: {getConditionText(product.condition)}
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="calendar-outline" size={20} color={colors.gray} />
            <Text style={styles.detailText}>
              Publicado: {formatters.formatRelativeTime(product.createdAt)}
            </Text>
          </View>
        </View>

        {/* Descripción */}
        <View style={styles.descriptionSection}>
          <Text style={styles.sectionTitle}>Descripción</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>

        {/* Información del vendedor */}
        <View style={styles.sellerSection}>
          <Text style={styles.sectionTitle}>Vendedor</Text>
          <View style={styles.sellerInfo}>
            <Ionicons name="person-circle-outline" size={40} color={colors.gray} />
            <View style={styles.sellerDetails}>
              <Text style={styles.sellerName}>{product.user?.name}</Text>
              <Text style={styles.sellerEmail}>{product.user?.email}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Botones de acción */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.favoriteButton} onPress={handleFavorite}>
          <Ionicons name="heart-outline" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Button
          title="Contactar Vendedor"
          onPress={handleContactSeller}
          fullWidth
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  imageContainer: {
    backgroundColor: colors.white,
  },
  mainImage: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  thumbnails: {
    padding: 12,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 8,
  },
  thumbnailActive: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 8,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 16,
  },
  details: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    marginLeft: 12,
    fontSize: 16,
    color: colors.dark,
  },
  descriptionSection: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: colors.gray,
    lineHeight: 24,
  },
  sellerSection: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sellerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sellerDetails: {
    marginLeft: 12,
  },
  sellerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.dark,
  },
  sellerEmail: {
    fontSize: 14,
    color: colors.gray,
  },
  actions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  favoriteButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
});

export default ProductDetailScreen;