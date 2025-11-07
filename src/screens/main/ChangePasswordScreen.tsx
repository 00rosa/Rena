import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button, Input } from '../../components/common';
import { colors } from '../../constants';

const changePasswordSchema = yup.object({
  currentPassword: yup.string().required('Contraseña actual es requerida'),
  newPassword: yup.string().min(6, 'Mínimo 6 caracteres').required('Nueva contraseña es requerida'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('newPassword')], 'Las contraseñas no coinciden')
    .required('Confirma tu nueva contraseña'),
});

type ChangePasswordData = yup.InferType<typeof changePasswordSchema>;

export const ChangePasswordScreen: React.FC = () => {
  const navigation = useNavigation();
  const { control, handleSubmit, formState: { errors } } = useForm<ChangePasswordData>({
    resolver: yupResolver(changePasswordSchema) as any,
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const handleChangePassword = async (data: ChangePasswordData) => {
    // Simular cambio de contraseña
    console.log('Cambiando contraseña:', data);
    
    Alert.alert(
      '¡Éxito!',
      'Tu contraseña ha sido cambiada correctamente',
      [
        { 
          text: 'OK', 
          onPress: () => navigation.goBack() 
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Cambiar Contraseña</Text>
      
      <View style={styles.formContainer}>
        <Controller
          control={control}
          name="currentPassword"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Contraseña Actual"
              value={value}
              onChangeText={onChange}
              placeholder="••••••"
              secureTextEntry
              error={errors.currentPassword?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="newPassword"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Nueva Contraseña"
              value={value}
              onChangeText={onChange}
              placeholder="••••••"
              secureTextEntry
              error={errors.newPassword?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Confirmar Nueva Contraseña"
              value={value}
              onChangeText={onChange}
              placeholder="••••••"
              secureTextEntry
              error={errors.confirmPassword?.message}
            />
          )}
        />

        <Button
          title="Cambiar Contraseña"
          onPress={handleSubmit(handleChangePassword)}
          fullWidth
        />
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          💡 Recomendaciones de seguridad:
        </Text>
        <Text style={styles.infoItem}>• Usa al menos 6 caracteres</Text>
        <Text style={styles.infoItem}>• Combina letras y números</Text>
        <Text style={styles.infoItem}>• Evita contraseñas comunes</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 20,
    textAlign: 'center',
  },
  formContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  infoContainer: {
    backgroundColor: colors.lightPrimary,
    borderRadius: 12,
    padding: 16,
  },
  infoText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.dark,
    marginBottom: 8,
  },
  infoItem: {
    fontSize: 14,
    color: colors.dark,
    marginBottom: 4,
    marginLeft: 8,
  },
});

export default ChangePasswordScreen;