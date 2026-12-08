import { createContext, useContext, useReducer } from "react";

// this only sends a message up, the cart is higher up.

// state is the cart array, action is the object that describes what to do to the cart
export function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.find((item) => item.id === action.product.id);
      // gives back first item where body is true, or undefined if not found

      if (existing) {
        // TODO case 1: already in cart, so return a new array with that item's quantity + 1
        return state.map((item) => {
          if (item.id === action.product.id) {
            return { ...item, quantity: item.quantity + 1 };
          } else {
            return item;
          }
        });
      }
      // TODO case 2: not in cart, so return a new array with the product added (quantity: 1)
      return [...state, { ...action.product, quantity: 1 }];
      // state copies every existing item, then the object at the end is the new item
    }

    case "CLEAR_CART":
      return [];

    case "REMOVE_ITEM":
      return state.filter((item) => item.id !== action.product.id);

    case "UPDATE_QUANTITY":
      if (action.quantity <= 0) {
        return state.filter((item) => item.id !== action.product.id);
      }
      return state.map((item) => {
        if (item.id === action.product.id) {
          return { ...item, quantity: action.quantity };
        } else {
          return item;
        }
      });

    default:
      return state;
  }
}

// createContext makes a shared "container" that any component can read from,
// without passing props down through every layer. It starts empty (null)
// until a Provider fills it.
const CartContext = createContext(null);

// CartProvider is a normal component. `children` is a prop: whatever you put
// between <CartProvider> and </CartProvider> (in our case, the whole app).
export function CartProvider({ children }) {
  // useReducer is React's hook (like useState, but driven by a reducer).
  // We hand it our cartReducer and a starting cart of [].
  // React keeps the cart for us and gives back:
  //   cart     - the current cart array
  //   dispatch - send an action, e.g. dispatch({ type: "ADD_ITEM", product })
  const [cart, dispatch] = useReducer(cartReducer, []);

  return (
    // The Provider fills the container: whatever is in `value` becomes
    // readable by every component inside it (all of `children`).
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

// Shortcut hook: any component inside CartProvider can write
//   const { cart, dispatch } = useCart();
// to pull the cart and dispatch back out of the container.
export function useCart() {
  return useContext(CartContext);
}
