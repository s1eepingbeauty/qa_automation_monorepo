import { test, expect } from '@playwright/test';

test('login page', async ({ page }) => {
   await page.goto('http://localhost:5173/auth/login')
   await expect(page.locator('#email')).toBeVisible()
   await expect(page.locator('#password')).toBeVisible()
   await expect(page.locator('button[type="submit"]')).toBeEnabled()

   await page.locator('#email').fill('goit@gmail.com')
   await page.locator('#password').fill('Foodies2025!')

   await expect(page.locator('#email')).toHaveValue('goit@gmail.com')
   await expect(page.locator('#password')).toHaveValue('Foodies2025!')
   // toContainText() - перевіряє, що елемент містить певний текст
   // toHaveCount() - перевіряє, що елемент містить певну кількість дочірніх елементів

   await page.getByRole('button', { name: 'Login' }).click()
   await expect(page.getByText('Invalid credentials')).not.toBeVisible() // перевіряємо, що повідомлення про помилку не відображається
   await expect(page).toHaveURL('http://localhost:5173/') // перевіряємо, що після логіну ми потрапили на головну сторінку
   await expect(page).not.toHaveURL('http://localhost:5173/auth/login') // перевіряємо, що після логіну ми не залишилися на сторінці логіну

   // поракуємо кількість рецептів на головній сторінці після логіну
   await expect(page.getByRole('article').first()).toBeVisible() // чекаємо, поки з'являться перший елемент з роллю 'article'
   const recipesCount = await page.getByRole('article').count()
   expect(recipesCount).toBeGreaterThan(0) // перевіряємо, що кількість рецептів на головній сторінці після логіну більше 0
   console.log(`Кількість рецептів на головній сторінці після логіну: ${recipesCount}`);
});