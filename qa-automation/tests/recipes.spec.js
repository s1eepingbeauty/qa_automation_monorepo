import { test, expect } from '@playwright/test';

test('картки рецептів відображаються на головній сторінці', async ({ page }) => {
   await page.goto('http://localhost:5173/auth/login')
   await expect(page.locator('#email')).toBeVisible()
   await expect(page.locator('#password')).toBeVisible()
   await expect(page.locator('button[type="submit"]')).toBeEnabled()
   await page.locator('#email').fill('goit@gmail.com')
   await page.locator('#password').fill('Foodies2025!')
   await expect(page.locator('#email')).toHaveValue('goit@gmail.com')
   await expect(page.locator('#password')).toHaveValue('Foodies2025!')
   await page.getByRole('button', { name: 'Login' }).click()
   await expect(page.getByText('Invalid credentials')).not.toBeVisible() 
   await expect(page).toHaveURL('http://localhost:5173/') 
   await expect(page).not.toHaveURL('http://localhost:5173/auth/login')

   await expect(page.getByRole('article').first()).toBeVisible()
   const recipesCount = await page.getByRole('article').count()
   expect(recipesCount).toBeGreaterThan(0) 
});

test('пошук рецепта за назвою', async ({ page }) => {
   await page.goto('http://localhost:5173/auth/login')
   await expect(page.locator('#email')).toBeVisible()
   await expect(page.locator('#password')).toBeVisible()
   await expect(page.locator('button[type="submit"]')).toBeEnabled()
   await page.locator('#email').fill('goit@gmail.com')
   await page.locator('#password').fill('Foodies2025!')
   await expect(page.locator('#email')).toHaveValue('goit@gmail.com')
   await expect(page.locator('#password')).toHaveValue('Foodies2025!')
   await page.getByRole('button', { name: 'Login' }).click()
   await expect(page.getByText('Invalid credentials')).not.toBeVisible() 
   await expect(page).toHaveURL('http://localhost:5173/') 
   await expect(page).not.toHaveURL('http://localhost:5173/auth/login')

   await page.getByPlaceholder('Search recipes').fill('avocado')
   await page.getByPlaceholder('Search recipes').press('Enter')

   await expect(page.getByRole('article').first()).toBeVisible()
   await expect(page.getByRole('article').first()).toContainText('avocado')

});