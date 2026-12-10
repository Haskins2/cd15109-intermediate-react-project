// Pure function: (current cart, action) -> new cart. No React here, which is
// why it lives in its own .js file and is easy to unit test.

// state is the cart array; action describes the change, e.g.
// { type: "ADD_ITEM", product } or { type: "UPDATE_QUANTITY", product, quantity }.
export function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.find((item) => item.id === action.product.id);
      // find returns the first matching item, or undefined if there isn't one.

      if (existing) {
        // Case 1: already in cart, so return a new array with that item's quantity + 1
        return state.map((item) => {
          if (item.id === action.product.id) {
            return { ...item, quantity: item.quantity + 1 };
          } else {
            return item;
          }
        });
      }
      // Case 2: not in cart, so return a new array with the product added (quantity: 1)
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
