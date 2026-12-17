import { test, expect } from '@playwright/test';
import {
  generateRandomEmail,
  generateTestUser,
  loginTestUser,
} from '../helpers/users.js';
import { calculateFinalPrice } from '../helpers/pricing.js';
import { buildRecipePayload } from '../helpers/recipes.js';

test('реєстрація нового користувача', async ({ page }) => {
  const email = generateRandomEmail('user');
  console.log(`Реєструємо нового користувача з email: ${email}`);
});

test('реєстрація тестового крористувача', async ({ page }) => {
  // Позиційні параметри — легко переплутати порядок
  const testUser1 = generateTestUser('user', 'test.com', true, 'admin');
  console.log(`Реєструємо тестового користувача з параметрами: ${testUser1}`);
  // Об'єкт-параметр — порядок не має значення, читається як конфігурація
  generateTestUser({
    prefix: 'user',
    domain: 'test.com',
    withPassword: true,
    role: 'admin',
  });
  // -----------------------------------------------------------------------
  // user_4821@test.com — жодного аргумента
  const testUser2 = generateTestUser();
  console.log(`Реєструємо тестового користувача без параметрів: ${testUser2}`);

  // user_9013@qa.com
  const testUser3 = generateTestUser({ domain: 'qa.com' });
  console.log(
    `Реєструємо тестового користувача з кастомним доменом: ${testUser3}`,
  );
});

test('перевірка ціни тарифу зі знижкою', async ({ page }) => {
  const finalPrice = calculateFinalPrice(499, 10);
  expect(finalPrice).toBe(449.1);

  //const finalPrice2 = calculateFinalPrice(1000, -50); // покаже помилку в терміналі Error: Некоректний відсоток знижки: -50
});

test('заповнити форму рецепта з payload', async ({ page }) => {
  // Arrange
  const email = process.env.TEST_EMAIL;
  const password = process.env.TEST_PASSWORD;
  const titleField = page.getByTestId('recipe-title-input');
  const descriptionField = page.getByTestId('recipe-description-input');
  const recipe = buildRecipePayload('Борщ', 4);

  // Act
  await loginTestUser(page, email, password);
  await page.locator('a[href="/add-recipe"]').click();
  await titleField.fill(recipe.title);
  await descriptionField.fill('Кількість порцій: ' + String(recipe.servings));

  // Assert
  await expect(titleField).toHaveValue(recipe.title);
  await expect(descriptionField).toHaveValue(
    'Кількість порцій: ' + String(recipe.servings),
  );
});
