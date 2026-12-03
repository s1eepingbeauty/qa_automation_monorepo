import { test, expect } from '@playwright/test';

test.describe('Вхід у Tasteorama', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/login');
  });

  test('успішний вхід переводить на головну сторінку', async ({ page }) => {
    const emailField = page.locator('#email');
    const passwordField = page.locator('#password');
    const submitButton = page.locator('button[type="submit"]');

    await emailField.fill(process.env.TEST_EMAIL);
    await passwordField.fill(process.env.TEST_PASSWORD);
    await submitButton.click();

    await expect(page).toHaveURL('/');
  });

  test('неправильний пароль показує помилку і не переводить на головну', async ({ page }) => {
    const emailField = page.locator('#email');
    const passwordField = page.locator('#password');
    const submitButton = page.locator('button[type="submit"]');
    const errorMessage = page.locator('.Toastify__toast--error'); // Локатор знайдено через DevTools у HW3. Клас позначає toast-помилку та не містить згенерованого хешу

    await emailField.fill(process.env.TEST_EMAIL);
    await passwordField.fill('wrongpassword');
    await submitButton.click();

    await expect(errorMessage).toContainText('UnauthorizedError'); // toContainText перевіряє наявність очікуваного тексту, не вимагаючи повного збігу
    await expect(page).toHaveURL('/auth/login');
  });
});

test.describe('Список рецептів Tasteorama', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('перша картка списку рецептів видима', async ({ page }) => {
    const recipeCards = page.locator('article');

    await expect(recipeCards).not.toHaveCount(0);
    await expect(recipeCards.first()).toBeVisible(); // Вибираємо першу картку за позицією, оскільки це прямо вимагає тестовий сценарій
  });
});
