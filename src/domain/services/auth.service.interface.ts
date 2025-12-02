import { LoginCredentials, AuthResponse } from '../models/auth.models';

/**
 * Servicio de autenticación - Define el contrato para operaciones de auth
 */
export interface IAuthService {
  login(credentials: LoginCredentials): Promise<AuthResponse>;
  logout(): Promise<void>;
  validateSession(): Promise<boolean>;
}
