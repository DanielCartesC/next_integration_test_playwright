import { test, expect } from '@playwright/test';
import { TestEnvironment } from '../../utils/test-environment';
import { LoginPage } from '../../pages/login.page';
import { HomePage } from '../../pages/home.page';

/**
 * ========================================
 * TESTS DE INTEGRACIÓN - LOGIN
 * ========================================
 * 
 * Estos tests simulan el comportamiento de un usuario real
 * probando el flujo de login de la aplicación.
 * 
 * Similar a integration_test en Flutter/Dart
 */

test.describe('Tests de Login - Simulación de Usuario Real', () => {
  let loginPage: LoginPage;
  let homePage: HomePage;

  // ==========================================
  // CONFIGURACIÓN INICIAL
  // ==========================================
  // Se ejecuta UNA VEZ antes de todos los tests
  test.beforeAll(async () => {
    await TestEnvironment.init();
    console.log('✅ Entorno de pruebas inicializado');
  });

  // Se ejecuta ANTES DE CADA test individual
  test.beforeEach(async ({ page }) => {
    // Crear instancias de las páginas que vamos a usar
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    
    // Ir a la página de login
    await loginPage.navigate();
    await TestEnvironment.waitForPageLoad(page);
    
    // Limpiar cualquier sesión anterior (localStorage, cookies)
    await TestEnvironment.cleanupAppState(page);
    
    console.log('🔄 Test iniciado - Página limpia');
  });

  // ==========================================
  // TEST 1: Login con contraseña INCORRECTA
  // ==========================================
  /**
   * Este test simula cuando un usuario se equivoca al escribir la contraseña.
   * Debe mostrar un mensaje de error y NO permitir el acceso.
   */
  test('❌ Test 1: Intentar login con credenciales INCORRECTAS', async ({ page }) => {
    console.log('\n========================================');
    console.log('🧪 TEST 1: Login Fallido');
    console.log('========================================\n');
    
    // Obtener las credenciales incorrectas del archivo .env.local
    const credencialesIncorrectas = TestEnvironment.getInvalidCredentials();
    
    console.log('📝 Paso 1: Escribiendo email incorrecto...');
    await page.fill('[data-testid="email-input"]', credencialesIncorrectas.email);
    await page.waitForTimeout(800); // Pausa de 800ms para ver el paso
    
    console.log('📝 Paso 2: Escribiendo contraseña incorrecta...');
    await page.fill('[data-testid="password-input"]', credencialesIncorrectas.password);
    await page.waitForTimeout(800); // Pausa para ver el paso
    
    console.log('🖱️  Paso 3: Haciendo clic en el botón de login...');
    await page.click('[data-testid="login-button"]');
    await page.waitForTimeout(1500); // Pausa para ver el loading
    
    console.log('⏳ Paso 4: Esperando respuesta del servidor...');
    // Esperar a que aparezca el mensaje de error
    const mensajeError = page.locator('[data-testid="error-message"]');
    await mensajeError.waitFor({ state: 'visible', timeout: 5000 });
    await page.waitForTimeout(1000); // Pausa para ver el error
    
    console.log('✅ Paso 5: Verificando que el mensaje de error aparece...');
    await expect(mensajeError).toContainText('Usuario y/o contraseña incorrectos');
    
    console.log('✅ Paso 6: Verificando que NO navegó a la página home...');
    // Verificar que seguimos en la página de login (NO se permitió el acceso)
    expect(page.url()).toContain('/login');
    
    await page.waitForTimeout(1000); // Pausa final para ver el resultado
    
    console.log('\n✅ TEST 1 COMPLETADO: Error mostrado correctamente\n');
  });

  // ==========================================
  // TEST 2: Login con credenciales CORRECTAS
  // ==========================================
  /**
   * Este test simula cuando un usuario ingresa correctamente sus datos.
   * Debe permitir el acceso y navegar a la página principal (home).
   */
  test('✅ Test 2: Login EXITOSO con credenciales correctas', async ({ page }) => {
    console.log('\n========================================');
    console.log('🧪 TEST 2: Login Exitoso');
    console.log('========================================\n');
    
    // Obtener las credenciales correctas del archivo .env.local
    const credencialesCorrectas = TestEnvironment.getValidCredentials();
    
    console.log('📝 Paso 1: Escribiendo email correcto...');
    await page.fill('[data-testid="email-input"]', credencialesCorrectas.email);
    await page.waitForTimeout(800); // Pausa para ver el paso
    
    console.log('📝 Paso 2: Escribiendo contraseña correcta...');
    await page.fill('[data-testid="password-input"]', credencialesCorrectas.password);
    await page.waitForTimeout(800); // Pausa para ver el paso
    
    console.log('🖱️  Paso 3: Haciendo clic en el botón de login...');
    await page.click('[data-testid="login-button"]');
    await page.waitForTimeout(1500); // Pausa para ver el loading
    
    console.log('⏳ Paso 4: Esperando autenticación...');
    // Esperar a que cargue la página home (indica login exitoso)
    // La URL cambia de /login a / (página raíz que es home)
    await page.waitForURL('http://localhost:3000/', { timeout: 10000 });
    await page.waitForTimeout(1000); // Pausa para ver la nueva página
    
    console.log('✅ Paso 5: Verificando que estamos en la página HOME...');
    // Verificar que la página home está visible
    const homePage = page.locator('[data-testid="home-page"]');
    await expect(homePage).toBeVisible();
    
    console.log('✅ Paso 6: Verificando información del usuario...');
    // Verificar que el email del usuario aparece en pantalla
    await expect(page.locator('text=' + credencialesCorrectas.email)).toBeVisible();
    await page.waitForTimeout(1000); // Pausa para ver los datos
    
    console.log('✅ Paso 7: Verificando que el token de sesión fue guardado...');
    // Verificar que el token fue guardado en localStorage
    const token = await page.evaluate(() => localStorage.getItem('auth_token'));
    expect(token).toBeTruthy();
    expect(token).toContain('mock-jwt-token');
    
    await page.waitForTimeout(1500); // Pausa final para ver el resultado completo
    
    console.log('\n✅ TEST 2 COMPLETADO: Login exitoso y navegación correcta\n');
  });
});
