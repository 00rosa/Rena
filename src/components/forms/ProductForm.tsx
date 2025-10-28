import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button, Input } from '../common';
import { Product } from '../../types';

const productSchema = yup.object({
  title: yup.string().required('Título es requerido'),
  description: yup.string().required('Descripción es requerida'),
  price: yup.number().positive('Precio debe ser positivo').required('Precio es requerido'),
  size: yup.string().required('Talla es requerida'),
  condition: yup.number().min(1).max(5).required('Condición es requerida'),
  categoryId: yup.string().required('Categoría es requerida'),
  forSale: yup.boolean().default(true),
  forRent: yup.boolean().default(false),
});

export type ProductFormData = yup.InferType<typeof productSchema>;

interface ProductFormProps {
  onSubmit: (data: ProductFormData) => void;
  loading?: boolean;
  initialData?: Partial<Product>;
  categories: any[];
}

export const ProductForm: React.FC<ProductFormProps> = ({
  onSubmit,
  loading = false,
  initialData,
  categories,
}) => {
  const { control, handleSubmit, formState: { errors } } = useForm<ProductFormData>({
    resolver: yupResolver(productSchema),
    defaultValues: {
      title: initialData?.title || '',
      description: initialData?.description || '',
      price: initialData?.price || 0,
      size: initialData?.size || '',
      condition: initialData?.condition || 1,
      categoryId: initialData?.categoryId || '',
      forSale: initialData?.forSale ?? true,
      forRent: initialData?.forRent ?? false,
    },
  });

  const conditionOptions = [
    { label: 'Nuevo', value: 1 },
    { label: 'Como nuevo', value: 2 },
    { label: 'Bueno', value: 3 },
    { label: 'Regular', value: 4 },
    { label: 'Malo', value: 5 },
  ];

  return (
    <ScrollView style={styles.container}>
      <Controller
        control={control}
        name="title"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Título del producto"
            value={value}
            onChangeText={onChange}
            placeholder="Ej: Vestido negro elegante"
            error={errors.title?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="description"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Descripción"
            value={value}
            onChangeText={onChange}
            placeholder="Describe tu producto..."
            error={errors.description?.message}
            multiline
            numberOfLines={4}
          />
        )}
      />

      <Controller
        control={control}
        name="price"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Precio ($)"
            value={value.toString()}
            onChangeText={(text) => onChange(parseFloat(text) || 0)}
            placeholder="0.00"
            error={errors.price?.message}
            keyboardType="numeric"
          />
        )}
      />

      <Controller
        control={control}
        name="size"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Talla"
            value={value}
            onChangeText={onChange}
            placeholder="Ej: M, 38, etc."
            error={errors.size?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="categoryId"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Categoría"
            value={value}
            onChangeText={onChange}
            placeholder="Selecciona categoría"
            error={errors.categoryId?.message}
          />
        )}
      />

      <Button
        title={initialData ? 'Actualizar Producto' : 'Crear Producto'}
        onPress={handleSubmit(onSubmit)}
        loading={loading}
        fullWidth
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});