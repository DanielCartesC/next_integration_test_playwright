import { Page } from '@playwright/test';

/**
 * Clase helper con utilidades para las pruebas
 */
export class TestHelpers {
  /**
   * Espera un tiempo específico (usar solo cuando sea necesario)
   */
  static async wait(ms: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Limpia el estado de autenticación
   */
  static async clearAuthState(page: Page): Promise<void> {
    await page.evaluate(() => {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
    });
  }

  /**
   * Verifica si el usuario está autenticado en localStorage
   */
  static async isUserAuthenticated(page: Page): Promise<boolean> {
    return await page.evaluate(() => {
      const token = localStorage.getItem('auth_token');
      return token !== null;
    });
  }

  /**
   * Obtiene el token de autenticación actual
   */
  static async getAuthToken(page: Page): Promise<string | null> {
    return await page.evaluate(() => {
      return localStorage.getItem('auth_token');
    });
  }

  /**
   * Imprime información de debug
   */
  static logInfo(message: string, data?: any): void {
    console.log(`[TEST INFO] ${message}`, data || '');
  }

  /**
   * Imprime errores de forma consistente
   */
  static logError(message: string, error?: any): void {
    console.error(`[TEST ERROR] ${message}`, error || '');
  }

  /**
   * Mide el tiempo de ejecución de una función
   */
  static async measureTime<T>(
    fn: () => Promise<T>,
    label: string
  ): Promise<T> {
    const start = Date.now();
    const result = await fn();
    const end = Date.now();
    console.log(`[TIMING] ${label}: ${end - start}ms`);
    return result;
  }
}
