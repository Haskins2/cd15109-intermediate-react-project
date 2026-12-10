import { useEffect, useReducer } from "react";
import { cartReducer } from "./cartReducer.js";
import { CartContext } from "./useCart.js";

// Only the provider component lives here. Keeping the reducer and the
// useCart hook in their own files keeps Vite's fast refresh happy
// (a .jsx file should only export components).

// The "drawer label" in localStorage where we keep the cart.
const STORAGE_KEY = "cart";

// Runs once, when the provider first mounts, to get the starting cart.
// localStorage only stores strings, so the cart was saved as JSON text
// and we turn it back into an array with JSON.parse.
function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    // Missing or corrupted data: just start with an empty cart.
    return [];
  }
}

// CartProvider is a normal component. `children` is a prop: whatever you put
// between <CartProvider> and </CartProvider> (in our case, the whole app).
export function CartProvider({ children }) {
  // useReducer is React's hook (like useState, but driven by a reducer).
  // We hand it our cartReducer and a starting cart of [].
  // React keeps the cart for us and gives back:
  //   cart     - the current cart array
  //   dispatch - send an action, e.g. dispatch({ type: "ADD_ITEM", product })
  // Third argument: React calls loadCart() once to build the starting state,
  // instead of always starting from [].
  const [cart, dispatch] = useReducer(cartReducer, [], loadCart);

  // Whenever the cart changes, save it. [cart] is the dependency list:
  // React re-runs this effect only after renders where cart is a new array.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  return (
    // The Provider fills the container: whatever is in `value` becomes
    // readable by every component inside it (all of `children`).
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}
