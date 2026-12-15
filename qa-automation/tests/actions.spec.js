import { test } from '@playwright/test';

test('click search button', async ({ page }) => {
   await page.goto('http://localhost:5173/')

   await page.getByRole('button', { name: 'Search' }).dblclick()
   await page.getByRole('article').first().click({button: 'right'})
   await page.getByRole('article').first().click({modifiers: ['Control']})
   await page.getByRole('article').first().click({position: {x: 0, y: 0}})

});

test('login page', async ({ page }) => {
   await page.goto('http://localhost:5173/auth/login')

   await page.locator('#email').fill('goit@gmail.com')
   await page.locator('#password').fill('Foodies2025!')
});

test('enter search request', async ({ page }) => {
   await page.goto('http://localhost:5173/')

   await page.getByPlaceholder('Search recipes').fill('avocado')
   await page.getByRole('button', { name: 'Search' }).press('Enter')
});

test('checkbox demo', async ({ page }) => {
   await page.goto('http://localhost:5173/auth/register')

   await page.locator('#terms').check()
});

test('add recipe', async ({ page }) => {
   await page.goto('http://localhost:5173/auth/login')

   await page.locator('#email').fill('goit@gmail.com')
   await page.locator('#password').fill('Foodies2025!')
   await page.getByRole('button', { name: 'Login' }).click()
   await page.locator('a[href="/add-recipe"]').click()
   await page.locator('#photoInput').setInputFiles(['data/test-image.jpg'])
});