import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/colors';

interface CategoryCardProps {
  category: {
    id: string;
    name: string;
    description?: string;
    icon?: string;
  };
  onPress: (category: any) => void;
  itemCount?: number;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  onPress,
  itemCount = 0,
}) => {
  const getIconName = (iconName?: string) => {
    const icons: { [key: string]: string } = {
      'sports': 'basketball-outline',
      'dresses': 'woman-outline',
      'shoes': 'footsteps-outline',
      'accessories': 'bag-outline',
    };
    return icons[iconName || ''] || 'grid-outline';
  };

  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress(category)}>
      <View style={styles.iconContainer}>
        <Ionicons 
          name={getIconName(category.icon) as any} 
          size={32} 
          color={colors.primary} 
        />
      </View>
      <Text style={styles.name} numberOfLines={2}>{category.name}</Text>
      {category.description && (
        <Text style={styles.description} numberOfLines={2}>
          {category.description}
        </Text>
      )}
      <Text style={styles.count}>{itemCount} productos</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    margin: 8,
    alignItems: 'center',
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minWidth: 140,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.lightPrimary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.dark,
    textAlign: 'center',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: colors.gray,
    textAlign: 'center',
    marginBottom: 8,
  },
  count: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: '600',
  },
});