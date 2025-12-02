import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object para la página Home
 * Encapsula las interacciones con la página principal
 */
export class HomePage {
  readonly page: Page;
  readonly homePageContainer: Locator;
  readonly logoutButton: Locator;
  readonly welcomeTitle: Locator;
  readonly routesSection: Locator;

  constructor(page: Page) {
    this.page = page;
    this.homePageContainer = page.getByTestId('home-page');
    this.logoutButton = page.getByTestId('logout-button');
    this.welcomeTitle = page.getByRole('heading', { name: 'Bienvenido' });
    this.routesSection = page.getByText('Rutas Disponibles');
  }

  /**
   * Verifica que la página home esté visible
   */
  async verifyPageIsVisible(): Promise<void> {
    await expect(this.homePageContainer).toBeVisible({ timeout: 10000 });
    await expect(this.welcomeTitle).toBeVisible();
    await expect(this.logoutButton).toBeVisible();
  }

  /**
   * Verifica que se muestre la sección de rutas
   */
  async verifyRoutesSection(): Promise<void> {
    await expect(this.routesSection).toBeVisible();
  }

  /**
   * Verifica que la información del usuario esté visible
   */
  async verifyUserInfo(email: string): Promise<void> {
    await expect(this.page.getByText(email)).toBeVisible();
  }

  /**
   * Hace clic en el botón de cerrar sesión
   */
  async logout(): Promise<void> {
    await this.logoutButton.click();
  }

  /**
   * Verifica la URL de la página
   */
  async verifyUrl(): Promise<void> {
    await expect(this.page).toHaveURL('/');
  }
}
