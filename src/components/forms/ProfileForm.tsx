import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button, Input } from '../common';
import { User } from '../../types';

// Esquema de validación
const profileSchema = yup.object({
  name: yup.string().required('Nombre es requerido'),
  email: yup.string().email('Email inválido').required('Email es requerido'),
  phone: yup.string().nullable().optional(),
});

// Tipo explícito para ProfileFormData
export type ProfileFormData = {
  name: string;
  email: string;
  phone?: string | null;
};

interface ProfileFormProps {
  onSubmit: (data: ProfileFormData) => void;
  loading?: boolean;
  initialData?: Partial<User>;
}

export const ProfileForm: React.FC<ProfileFormProps> = ({
  onSubmit,
  loading = false,
  initialData,
}) => {
  const { 
    control, 
    handleSubmit, 
    formState: { errors, isValid } 
  } = useForm<ProfileFormData>({
    resolver: yupResolver(profileSchema) as any, // ✅ Solución: agregar 'as any'
    defaultValues: {
      name: initialData?.name || '',
      email: initialData?.email || '',
      phone: initialData?.phone || '',
    },
    mode: 'onChange', // ✅ Mejora: validar mientras se escribe
  });

  // ✅ Solución: Envolver handleSubmit correctamente
  const onFormSubmit = (data: ProfileFormData) => {
    onSubmit(data);
  };

  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Nombre completo"
            value={value}
            onChangeText={onChange}
            placeholder="Tu nombre"
            error={errors.name?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Email"
            value={value}
            onChangeText={onChange}
            placeholder="tu@email.com"
            error={errors.email?.message}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        )}
      />

      <Controller
        control={control}
        name="phone"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Teléfono"
            value={value || ''}
            onChangeText={onChange}
            placeholder="+52 123 456 7890"
            error={errors.phone?.message}
            keyboardType="phone-pad"
          />
        )}
      />

      <Button
        title="Actualizar Perfil"
        onPress={handleSubmit(onFormSubmit)} // ✅ Solución: usar handleSubmit directamente
        loading={loading}
        fullWidth
        style={styles.button}
        disabled={!isValid} // ✅ Opcional: deshabilitar si el formulario no es válido
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 16,
  },
  button: {
    marginTop: 8,
  },
});