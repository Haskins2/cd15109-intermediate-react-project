import { createContext, useContext } from "react";

// createContext makes a shared "container" that any component can read from,
// without passing props down through every layer. It starts empty (null)
// until a Provider fills it.
export const CartContext = createContext(null);

// Shortcut hook: any component inside CartProvider can write
//   const { cart, dispatch } = useCart();
// to pull the cart and dispatch back out of the container.
export function useCart() {
  const value = useContext(CartContext);
  // Fail loudly if a component forgets to sit inside <CartProvider>.
  if (value === null) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return value;
}
