import { LoginCredentials, AuthResponse } from '@/domain/models/auth.models';
import { IAuthService } from '@/domain/services/auth.service.interface';

/**
 * Implementación del servicio de autenticación
 * En un proyecto real, esto haría llamadas a una API
 */
export class AuthServiceImpl implements IAuthService {
  private readonly apiUrl: string;

  constructor() {
    this.apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://api.example.com';
  }

  /**
   * Simula el login del usuario
   * En producción, esto haría una llamada HTTP a tu backend
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Validación básica
    if (!credentials.email || !credentials.password) {
      return {
        success: false,
        message: 'Email y contraseña son requeridos',
      };
    }

    // Simular validación de credenciales
    // En producción, esto vendría del backend
    const validEmail = process.env.TEST_USER_EMAIL || 'test.user@example.com';
    const validPassword = process.env.TEST_USER_PASSWORD || 'TestPassword123';

    if (credentials.email === validEmail && credentials.password === validPassword) {
      return {
        success: true,
        user: {
          id: '12345',
          email: credentials.email,
          name: 'Usuario de Prueba',
          role: 'user',
        },
        token: 'mock-jwt-token-' + Date.now(),
      };
    }

    return {
      success: false,
      message: 'Usuario y/o contraseña incorrectos. Inténtalo de nuevo',
    };
  }

  async logout(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    // Limpiar tokens, sesiones, etc.
  }

  async validateSession(): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 300));
    // Validar token con el backend
    return false;
  }
}
