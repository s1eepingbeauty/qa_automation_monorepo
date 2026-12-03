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

  test('кнопка попередньої сторінки стає активною після переходу вперед', async ({ page }) => {
    const prevPageBtn = page.locator('button[aria-label="previous page"]');
    const nextPageBtn = page.locator('button[aria-label="next page"]');

    await expect(prevPageBtn).toBeDisabled();
    await nextPageBtn.click();
    await expect(prevPageBtn).toBeEnabled();
  });

  test('кнопка Reset filters стає активною після вбору категорії рецептів', async ({ page }) => {
    // Локатори вибрано за роллю та доступною назвою елементів, без залежності від CSS-класів
    const filterBtn = page.getByRole('button', { name: 'Filters' });
    const resetFilterBtn = page.getByRole('button', { name: 'Reset Filters' });
    const categoryDropdown = page.getByText('Category');
    const categoryOption = page.getByRole('option', { name: 'Dessert' });

    await filterBtn.click();
    await expect(resetFilterBtn).toBeDisabled();

    await categoryDropdown.click();
    await expect(categoryOption).toBeVisible();
    await categoryOption.click();

    await expect(resetFilterBtn).toBeEnabled();
  });

  test('відкрити конкретний рецепт за назвою через фільтр за текстом', async ({ page }) => {
    const recipeName = 'Christmas cake';
    const recipeCard = page.getByRole('article').filter({ hasText: recipeName });
    const learnMoreBtn = recipeCard.getByRole('button', { name: 'Learn more' });

    await learnMoreBtn.click();
    await expect(page.getByRole('heading', { name: recipeName, level: 1, exact: true })).toBeVisible(); // Перевіряємо, що сторінка рецепта завантажилася і відображає його назву
    await expect(page).toHaveURL(/\/recipes\/\d+$/); // ID рецепта може змінюватися, тому перевіряємо маршрут регулярним виразом
  });
  
});
