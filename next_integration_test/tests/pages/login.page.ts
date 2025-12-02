import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object para la página de Login
 * Encapsula las interacciones con la página de login
 */
export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByTestId('email-input');
    this.passwordInput = page.getByTestId('password-input');
    this.loginButton = page.getByTestId('login-button');
    this.errorMessage = page.getByTestId('error-message');
  }

  /**
   * Navega a la página de login
   */
  async navigate(): Promise<void> {
    await this.page.goto('/login');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Verifica que la página de login esté visible
   */
  async verifyPageIsVisible(): Promise<void> {
    await expect(this.page.getByTestId('login-page')).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  /**
   * Completa el formulario de login
   */
  async fillLoginForm(email: string, password: string): Promise<void> {
    await this.emailInput.clear();
    await this.emailInput.fill(email);
    await this.passwordInput.clear();
    await this.passwordInput.fill(password);
  }

  /**
   * Hace clic en el botón de login
   */
  async clickLoginButton(): Promise<void> {
    await this.loginButton.click();
  }

  /**
   * Realiza el proceso completo de login
   */
  async login(email: string, password: string): Promise<void> {
    await this.fillLoginForm(email, password);
    await this.clickLoginButton();
  }

  /**
   * Verifica que el botón de login esté habilitado
   */
  async verifyLoginButtonIsEnabled(): Promise<void> {
    await expect(this.loginButton).toBeEnabled();
  }

  /**
   * Verifica que el botón de login esté deshabilitado
   */
  async verifyLoginButtonIsDisabled(): Promise<void> {
    await expect(this.loginButton).toBeDisabled();
  }

  /**
   * Verifica que se muestre un mensaje de error
   */
  async verifyErrorMessage(expectedMessage: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedMessage);
  }

  /**
   * Verifica que no haya mensaje de error
   */
  async verifyNoErrorMessage(): Promise<void> {
    await expect(this.errorMessage).not.toBeVisible();
  }

  /**
   * Espera a que el botón de login esté en estado de carga
   */
  async waitForLoadingState(): Promise<void> {
    await expect(this.loginButton).toContainText('Iniciando sesión...');
  }
}
