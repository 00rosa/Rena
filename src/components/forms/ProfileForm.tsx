import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button, Input } from '../common';
import { User } from '../../types';

const profileSchema = yup.object({
  name: yup.string().required('Nombre es requerido'),
  email: yup.string().email('Email inválido').required('Email es requerido'),
  phone: yup.string().optional(),
});

export type ProfileFormData = yup.InferType<typeof profileSchema>;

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
  const { control, handleSubmit, formState: { errors } } = useForm<ProfileFormData>({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      name: initialData?.name || '',
      email: initialData?.email || '',
      phone: initialData?.phone || '',
    },
  });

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
            value={value}
            onChangeText={onChange}
            placeholder="+52 123 456 7890"
            error={errors.phone?.message}
            keyboardType="phone-pad"
          />
        )}
      />

      <Button
        title="Actualizar Perfil"
        onPress={handleSubmit(onSubmit)}
        loading={loading}
        fullWidth
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
});