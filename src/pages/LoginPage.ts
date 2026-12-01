import { Locator, Page } from '@playwright/test';
import { test } from '../fixtures/addToCartFixture'

export class LoginPage {
  readonly page: Page;
  readonly usernameTextBox: Locator;
  readonly passwordTextBox: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameTextBox = page.getByPlaceholder('Username'); 
    this.passwordTextBox = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });

  }

  async openApplication() {
    // Nếu đã cấu hình baseURL trong playwright.config.ts thì chỉ cần dùng '/'
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(usernameVal: string, passwordVal: string) {
    await this.usernameTextBox.fill(usernameVal);
    await this.passwordTextBox.fill(passwordVal);
    await this.loginButton.click();
  }
}
export { test , expect } from '@playwright/test';