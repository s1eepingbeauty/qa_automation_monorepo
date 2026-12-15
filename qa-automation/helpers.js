// хелпер функція для генерації випадкового email

//додаю export перед функцією, щоб її можна було імпортувати в інших файлах
export function generateRandomEmail(prefix) {
  const randomString = Math.floor(Math.random() * 10000); // генеруємо випадкове число
  return `${prefix}_${randomString}@test.com`;
}

//         назва функції         параметри функції
export function calculateFinalPrice(price, discountPercent) {
  const discount = price * (discountPercent / 100);
  return price - discount; // повертає ціну зі знижкою
}
