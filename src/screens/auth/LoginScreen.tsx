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
import { LoginForm, LoginFormData } from '../../components/forms';
import { colors } from '../../constants';

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation();
  const { login, loading } = useAuth();

  const handleLogin = async (data: LoginFormData) => {
    const result = await login(data);
    if (!result.success) {
      // Aquí podrías mostrar un alerta con el error
      console.log('Error de login:', result.error);
    }
  };

  const handleRegister = () => {
    navigation.navigate('Register' as never);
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
            <Text style={styles.subtitle}>Bienvenido de nuevo</Text>
            <Text style={styles.description}>
              Inicia sesión en tu cuenta para continuar
            </Text>
          </View>

          {/* Formulario */}
          <View style={styles.formContainer}>
            <LoginForm onSubmit={handleLogin} loading={loading} />
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>¿No tienes una cuenta?</Text>
            <TouchableOpacity onPress={handleRegister}>
              <Text style={styles.registerLink}>Regístrate aquí</Text>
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
  registerLink: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
  },
});

export default LoginScreen;