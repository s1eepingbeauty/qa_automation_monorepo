export function calculateFinalPrice(price, discountPercent) {
  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error(`Некоректний відсоток знижки: ${discountPercent}`);
  }
  const discount = price * (discountPercent / 100);
  return price - discount;
}