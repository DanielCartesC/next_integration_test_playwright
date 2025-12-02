import * as dotenv from 'dotenv';
import { chromium, Browser, Page } from '@playwright/test';

/**
 * Clase para configurar el entorno de pruebas
 * Similar a test_environment.dart en Flutter
 */
export class TestEnvironment {
  private static isInitialized = false;

  /**
   * Inicializa el entorno de pruebas
   * Carga variables de entorno y configuraciones necesarias
   */
  static async init(): Promise<void> {
    if (this.isInitialized) {
      return;
    }

    // Cargar variables de entorno desde .env.local
    dotenv.config({ path: '.env.local' });

    // Verificar que las variables necesarias estén cargadas
    this.validateEnvironmentVariables();

    this.isInitialized = true;
    console.log('✅ Entorno de pruebas inicializado correctamente');
  }

  /**
   * Valida que las variables de entorno necesarias estén presentes
   */
  private static validateEnvironmentVariables(): void {
    const requiredVars = [
      'TEST_USER_EMAIL',
      'TEST_USER_PASSWORD',
      'TEST_INVALID_EMAIL',
      'TEST_INVALID_PASSWORD',
    ];

    const missingVars = requiredVars.filter(varName => !process.env[varName]);

    if (missingVars.length > 0) {
      throw new Error(
        `Variables de entorno faltantes: ${missingVars.join(', ')}\n` +
        'Por favor, crea un archivo .env.local con las credenciales necesarias.'
      );
    }
  }

  /**
   * Obtiene las credenciales de prueba válidas
   */
  static getValidCredentials(): { email: string; password: string } {
    return {
      email: process.env.TEST_USER_EMAIL!,
      password: process.env.TEST_USER_PASSWORD!,
    };
  }

  /**
   * Obtiene las credenciales de prueba inválidas
   */
  static getInvalidCredentials(): { email: string; password: string } {
    return {
      email: process.env.TEST_INVALID_EMAIL!,
      password: process.env.TEST_INVALID_PASSWORD!,
    };
  }

  /**
   * Limpia el estado de la aplicación (localStorage, cookies, etc.)
   */
  static async cleanupAppState(page: Page): Promise<void> {
    try {
      await page.evaluate(() => {
        localStorage.clear();
        sessionStorage.clear();
      });
    } catch (error) {
      // Si falla (porque la página aún no está cargada), usar el contexto del navegador
      await page.context().clearCookies();
    }
  }

  /**
   * Espera a que la página esté completamente cargada
   */
  static async waitForPageLoad(page: Page): Promise<void> {
    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('networkidle');
  }

  /**
   * Toma una captura de pantalla con timestamp
   */
  static async takeScreenshot(page: Page, name: string): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await page.screenshot({ 
      path: `test-results/screenshots/${name}-${timestamp}.png`,
      fullPage: true 
    });
  }
}
