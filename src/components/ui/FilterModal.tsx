import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../common';
import { colors } from '../../constants/colors';

interface FilterOption {
  label: string;
  value: string;
}

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: any) => void;
  categories: FilterOption[];
  conditions: FilterOption[];
  selectedCategory?: string;
  selectedCondition?: string;
  priceRange: { min: number; max: number };
  onPriceRangeChange: (range: { min: number; max: number }) => void;
}

export const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  onClose,
  onApply,
  categories,
  conditions,
  selectedCategory,
  selectedCondition,
  priceRange,
  onPriceRangeChange,
}) => {
  const [localFilters, setLocalFilters] = React.useState({
    category: selectedCategory,
    condition: selectedCondition,
    priceRange: { ...priceRange },
  });

  const handleApply = () => {
    onApply(localFilters);
    onClose();
  };

  const handleReset = () => {
    setLocalFilters({
      category: undefined,
      condition: undefined,
      priceRange: { min: 0, max: 10000 },
    });
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Filtrar Productos</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={colors.dark} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          {/* Categorías */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Categoría</Text>
            <View style={styles.options}>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.value}
                  style={[
                    styles.option,
                    localFilters.category === category.value && styles.optionSelected,
                  ]}
                  onPress={() =>
                    setLocalFilters(prev => ({
                      ...prev,
                      category: prev.category === category.value ? undefined : category.value,
                    }))
                  }
                >
                  <Text
                    style={[
                      styles.optionText,
                      localFilters.category === category.value && styles.optionTextSelected,
                    ]}
                  >
                    {category.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Condición */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Condición</Text>
            <View style={styles.options}>
              {conditions.map((condition) => (
                <TouchableOpacity
                  key={condition.value}
                  style={[
                    styles.option,
                    localFilters.condition === condition.value && styles.optionSelected,
                  ]}
                  onPress={() =>
                    setLocalFilters(prev => ({
                      ...prev,
                      condition: prev.condition === condition.value ? undefined : condition.value,
                    }))
                  }
                >
                  <Text
                    style={[
                      styles.optionText,
                      localFilters.condition === condition.value && styles.optionTextSelected,
                    ]}
                  >
                    {condition.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Rango de Precio */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Precio: ${localFilters.priceRange.min} - ${localFilters.priceRange.max}
            </Text>
            {/* Aquí irían los sliders para precio */}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Button
            title="Reiniciar"
            onPress={handleReset}
            variant="outline"
            fullWidth
          />
          <Button
            title="Aplicar Filtros"
            onPress={handleApply}
            fullWidth
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.white,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.dark,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.dark,
    marginBottom: 12,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  optionSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  optionText: {
    fontSize: 14,
    color: colors.dark,
  },
  optionTextSelected: {
    color: colors.white,
  },
  footer: {
    padding: 16,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
  },
});