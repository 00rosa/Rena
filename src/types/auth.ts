export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatarUrl?: string; // ✅ Cambiado de avatar_url a avatarUrl para consistencia
  createdAt: string;
  updatedAt?: string;
  lastLogin?: string;
  isActive: boolean;
  role: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}