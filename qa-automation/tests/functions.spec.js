import { test, expect } from '@playwright/test';
import { generateRandomEmail, calculateFinalPrice } from '../helpers'; // імпортуємо функції з файлу helpers.js

test('реєстрація нового користувача', async ({ page }) => {
  const email = generateRandomEmail('user'); // викликаємо функцію для генерації випадкового email
  console.log(`Реєструємо нового користувача з email: ${email}`);
});

test('перевірка ціни тарифу зі знижкою', async ({ page }) => {
  const finalPrice = calculateFinalPrice(499, 10); // в дужках аргументи функції
  expect(finalPrice).toBe(449.1); // перевіряємо, що ціна зі знижкою правильна
});
