export function generateRandomEmail(prefix) {
  const randomString = Math.floor(Math.random() * 10000); // генеруємо випадкове число
  return `${prefix}_${randomString}@test.com`;
}

export function generateTestUser({
  prefix = 'user',
  domain = 'test.com',
} = {}) {
  const random = Math.floor(Math.random() * 10000);
  return `${prefix}_${random}@${domain}`;
}

export function loginTestUser(page, email, password) {
  return page.goto('/auth/login')
    .then(() => page.locator('#email').fill(email))
    .then(() => page.locator('#password').fill(password))
    .then(() => page.getByRole('button', { name: 'Login' }).click());
}