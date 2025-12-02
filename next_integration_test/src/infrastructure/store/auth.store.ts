import { create } from 'zustand';
import { AuthState, LoginCredentials } from '@/domain/models/auth.models';
import { AuthServiceImpl } from '@/infrastructure/services/auth.service.impl';

/**
 * Store global de autenticación usando Zustand
 * Maneja el estado de autenticación de la aplicación
 */
interface AuthStore extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

const authService = new AuthServiceImpl();

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (credentials: LoginCredentials) => {
    set({ isLoading: true, error: null });

    try {
      const response = await authService.login(credentials);

      if (response.success && response.user && response.token) {
        // Guardar token en localStorage
        localStorage.setItem('auth_token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        set({
          user: response.user,
          token: response.token,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
      } else {
        set({
          isLoading: false,
          error: response.message || 'Error al iniciar sesión',
        });
      }
    } catch (error) {
      set({
        isLoading: false,
        error: 'Error de conexión. Inténtalo de nuevo',
      });
    }
  },

  logout: async () => {
    await authService.logout();
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    });
  },

  clearError: () => set({ error: null }),
}));
