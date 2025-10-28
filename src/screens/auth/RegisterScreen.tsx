import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../hooks';
import { RegisterForm, RegisterFormData } from '../../components/forms';
import { colors } from '../../constants';

export const RegisterScreen: React.FC = () => {
  const navigation = useNavigation();
  const { register, loading } = useAuth();

  const handleRegister = async (data: RegisterFormData) => {
    const result = await register(data);
    if (!result.success) {
      // Aquí podrías mostrar un alerta con el error
      console.log('Error de registro:', result.error);
    }
  };

  const handleLogin = () => {
    navigation.navigate('Login' as never);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Rena</Text>
            <Text style={styles.subtitle}>Crear cuenta</Text>
            <Text style={styles.description}>
              Regístrate para empezar a vender y rentar ropa
            </Text>
          </View>

          {/* Formulario */}
          <View style={styles.formContainer}>
            <RegisterForm onSubmit={handleRegister} loading={loading} />
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>¿Ya tienes una cuenta?</Text>
            <TouchableOpacity onPress={handleLogin}>
              <Text style={styles.loginLink}>Inicia sesión aquí</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.dark,
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: colors.gray,
    textAlign: 'center',
  },
  formContainer: {
    marginBottom: 24,
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
  },
  footerText: {
    fontSize: 16,
    color: colors.gray,
    marginBottom: 8,
  },
  loginLink: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
  },
});

export default RegisterScreen;