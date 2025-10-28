import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../../types';
import { colors } from '../../constants/colors';
import { formatters } from '../../utils';

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
  onFavorite?: (product: Product) => void;
  isFavorite?: boolean;
  showActions?: boolean;
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onPress,
  onFavorite,
  isFavorite = false,
  showActions = false,
  onEdit,
  onDelete,
}) => {
  const handlePress = () => {
    onPress(product);
  };

  const handleFavorite = () => {
    onFavorite?.(product);
  };

  const getConditionText = (condition: number) => {
    const conditions = ['Nuevo', 'Como nuevo', 'Bueno', 'Regular', 'Malo'];
    return conditions[condition - 1] || 'Desconocido';
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.images?.[0]?.imageUrl || 'https://via.placeholder.com/150' }}
          style={styles.image}
        />
        {onFavorite && (
          <TouchableOpacity style={styles.favoriteButton} onPress={handleFavorite}>
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={20}
              color={isFavorite ? colors.error : colors.white}
            />
          </TouchableOpacity>
        )}
        <View style={styles.priceTag}>
          <Text style={styles.priceText}>{formatters.formatCurrency(product.price)}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
        <Text style={styles.condition}>{getConditionText(product.condition)}</Text>
        <Text style={styles.size}>Talla: {product.size}</Text>
        
        {showActions && onEdit && onDelete && (
          <View style={styles.actions}>
            <TouchableOpacity 
              style={[styles.actionButton, styles.editButton]}
              onPress={() => onEdit(product)}
            >
              <Ionicons name="pencil" size={16} color={colors.white} />
              <Text style={styles.actionText}>Editar</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.actionButton, styles.deleteButton]}
              onPress={() => onDelete(product)}
            >
              <Ionicons name="trash" size={16} color={colors.white} />
              <Text style={styles.actionText}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: 12,
    margin: 8,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 20,
    padding: 6,
  },
  priceTag: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  priceText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 4,
  },
  condition: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 2,
  },
  size: {
    fontSize: 14,
    color: colors.gray,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 8,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    borderRadius: 6,
    gap: 4,
  },
  editButton: {
    backgroundColor: colors.primary,
  },
  deleteButton: {
    backgroundColor: colors.error,
  },
  actionText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
});