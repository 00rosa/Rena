import * as yup from 'yup';

export const validators = {
  email: yup.string().email('Email inválido').required('Email es requerido'),
  password: yup.string().min(6, 'Mínimo 6 caracteres').required('Contraseña es requerida'),
  name: yup.string().required('Nombre es requerido'),
  phone: yup.string().matches(/^\+?[\d\s-]+$/, 'Teléfono inválido'),
  price: yup.number().positive('Precio debe ser positivo').required('Precio es requerido'),
  requiredString: (message: string = 'Este campo es requerido') => 
    yup.string().required(message),
};

// Esquemas de validación predefinidos
export const schemas = {
  login: yup.object({
    email: validators.email,
    password: validators.password,
  }),
  register: yup.object({
    name: validators.name,
    email: validators.email,
    phone: validators.phone.optional(),
    password: validators.password,
    confirmPassword: yup.string()
      .oneOf([yup.ref('password')], 'Las contraseñas no coinciden')
      .required('Confirma tu contraseña'),
  }),
  product: yup.object({
    title: validators.requiredString('Título es requerido'),
    description: validators.requiredString('Descripción es requerida'),
    price: validators.price,
    size: validators.requiredString('Talla es requerida'),
    condition: yup.number().min(1).max(5).required('Condición es requerida'),
    categoryId: validators.requiredString('Categoría es requerida'),
  }),
};

export default validators;