// Small pure helpers shared by the cart, checkout and confirmation pages.
export function getCartTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function getItemCount(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}
