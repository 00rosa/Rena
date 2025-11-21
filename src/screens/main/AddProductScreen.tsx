import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useProducts, useCategories } from '../../hooks';
import { ProductForm, ProductFormData } from '../../components/forms';
import { LoadingSpinner, Button } from '../../components/common';
import { colors } from '../../constants';

export const AddProductScreen: React.FC = () => {
  const navigation = useNavigation();
  const { createProduct, loading } = useProducts();
  const { items: categories } = useCategories();
  const [images, setImages] = useState<string[]>([]);
  const [permission, setPermission] = useState<boolean | null>(null);

  useEffect(() => {
    requestPermission();
  }, []);

  const requestPermission = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      setPermission(status === 'granted');
      
      if (status !== 'granted') {
        Alert.alert(
          'Permisos necesarios',
          'Necesitamos acceso a tu galería para subir imágenes de productos.'
        );
      }
    }
  };

  const handleSubmit = async (data: ProductFormData) => {
    if (images.length === 0) {
      Alert.alert('Error', 'Por favor agrega al menos una imagen del producto.');
      return;
    }

     // Convertir URIs a objetos File
  const imageFiles = await Promise.all(
    images.map(async (uri, index) => {
      const response = await fetch(uri);
      const blob = await response.blob();
      return new File([blob], `image-${index}.jpg`, { type: 'image/jpeg' });
    })
  );

  const result = await createProduct({
    ...data,
    images: images.map((uri, index) => ({
      imageUrl: uri,
      sortOrder: index,
    })),
  } as any);

    if (result.success) {
      Alert.alert(
        '¡Éxito!',
        'Producto creado correctamente',
        [
          { 
            text: 'OK', 
            onPress: () => navigation.navigate('MyProducts' as never) 
          }
        ]
      );
    } else {
      Alert.alert('Error', result.error || 'Error al crear el producto');
    }
  };

  const pickImage = async () => {
    if (permission === false) {
      Alert.alert(
        'Permiso denegado',
        'Necesitas permitir el acceso a la galería en la configuración de tu dispositivo.'
      );
      return;
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
        allowsMultipleSelection: false,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        if (images.length >= 5) {
          Alert.alert('Límite alcanzado', 'Solo puedes agregar hasta 5 imágenes por producto.');
          return;
        }
        setImages(prev => [...prev, result.assets[0].uri]);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'No se pudo seleccionar la imagen. Intenta de nuevo.');
    }
  };

  const takePhoto = async () => {
    if (permission === false) {
      Alert.alert(
        'Permiso denegado',
        'Necesitas permitir el acceso a la cámara en la configuración de tu dispositivo.'
      );
      return;
    }

    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permisos necesarios', 'Necesitamos acceso a tu cámara para tomar fotos.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        if (images.length >= 5) {
          Alert.alert('Límite alcanzado', 'Solo puedes agregar hasta 5 imágenes por producto.');
          return;
        }
        setImages(prev => [...prev, result.assets[0].uri]);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'No se pudo tomar la foto. Intenta de nuevo.');
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const showImagePickerOptions = () => {
    Alert.alert(
      'Agregar imagen',
      'Selecciona una opción:',
      [
        {
          text: 'Tomar foto',
          onPress: takePhoto,
        },
        {
          text: 'Elegir de galería',
          onPress: pickImage,
        },
        {
          text: 'Cancelar',
          style: 'cancel',
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Subida de imágenes */}
      <View style={styles.imageSection}>
        <Text style={styles.sectionTitle}>Imágenes del Producto</Text>
        <Text style={styles.sectionSubtitle}>
          Agrega hasta 5 imágenes de tu producto ({images.length}/5)
        </Text>
        
        <View style={styles.imagesContainer}>
          {images.map((uri, index) => (
            <View key={index} style={styles.imageWrapper}>
              <Image source={{ uri }} style={styles.image} />
              <TouchableOpacity
                style={styles.removeImageButton}
                onPress={() => removeImage(index)}
              >
                <Ionicons name="close" size={16} color={colors.white} />
              </TouchableOpacity>
            </View>
          ))}
          
          {images.length < 5 && (
            <TouchableOpacity 
              style={styles.addImageButton} 
              onPress={showImagePickerOptions}
            >
              <Ionicons name="add" size={32} color={colors.gray} />
              <Text style={styles.addImageText}>Agregar imagen</Text>
            </TouchableOpacity>
          )}
        </View>

        {images.length === 0 && (
          <View style={styles.noImagesContainer}>
            <Ionicons name="images-outline" size={64} color={colors.lightGray} />
            <Text style={styles.noImagesText}>
              Agrega imágenes de tu producto para mostrar a los compradores
            </Text>
          </View>
        )}
      </View>

      {/* Formulario */}
      <View style={styles.formSection}>
        <ProductForm
          onSubmit={handleSubmit}
          loading={loading}
          categories={categories}
        />
      </View>

      {loading && <LoadingSpinner />}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  imageSection: {
    backgroundColor: colors.white,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 16,
  },
  imagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  imageWrapper: {
    position: 'relative',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: colors.eggshell,
  },
  removeImageButton: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: colors.error,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  addImageButton: {
    width: 80,
    height: 80,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.eggshell,
  },
  addImageText: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 4,
    textAlign: 'center',
  },
  noImagesContainer: {
    alignItems: 'center',
    padding: 20,
  },
  noImagesText: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  formSection: {
    backgroundColor: colors.white,
    padding: 16,
  },
});

export default AddProductScreen;