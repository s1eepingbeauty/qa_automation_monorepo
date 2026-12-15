import { test, expect } from '@playwright/test';

// хелпер функція для генерації випадкового email
function generateRandomEmail(prefix) {
  const randomString = Math.floor(Math.random() * 10000); // генеруємо випадкове число
  return `${prefix}_${randomString}@test.com`;
}

//         назва функції         параметри функції
function calculateFinalPrice(price, discountPercent) {
  const discount = price * (discountPercent / 100);
  return price - discount; // повертає ціну зі знижкою
}

test('реєстрація нового користувача', async ({ page }) => {
  const email = generateRandomEmail('user'); // викликаємо функцію для генерації випадкового email
  console.log(`Реєструємо нового користувача з email: ${email}`);
});

test('перевірка ціни тарифу зі знижкою', async ({ page }) => {
  const finalPrice = calculateFinalPrice(499, 10); // в дужках аргументи функції
  expect(finalPrice).toBe(449.1); // перевіряємо, що ціна зі знижкою правильна
});
