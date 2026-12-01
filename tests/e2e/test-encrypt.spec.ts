import { decryptData } from '../../src/utils/cryptoUtil';
import secureData from '../../src/data/securedata.json';
import {test} from '../../src/fixtures/addToCartFixture'
import {expect} from '@playwright/test';

test.describe('Kiểm thử đăng nhập với dữ liệu mã hóa', () => {
  test('Đăng nhập từ dữ liệu mã hóa trong file JSON', async ({ page, loginPage }) => {
    const username = decryptData(secureData.encryptedUsername);
    const password = decryptData(secureData.encryptedPassword);

    await loginPage.openApplication();
    await loginPage.login(username, password);

    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  test('Đăng nhập từ biến môi trường đã mã hóa (.env)', async ({ page, loginPage }) => {
    const username = decryptData(process.env.ENCRYPTED_USERNAME);
    const password = decryptData(process.env.ENCRYPTED_PASSWORD);

    await loginPage.openApplication();
    await loginPage.login(username, password);

    await expect(page).toHaveURL(/.*inventory\.html/);
  });
});