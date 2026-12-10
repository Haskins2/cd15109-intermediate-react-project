import { useCart } from "../context/useCart.js";
import { Link } from "react-router-dom";

export default function CartPage() {
  const { cart, dispatch } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
        <p className="text-slate-600">Your cart is empty.</p>
        <Link
          to="/"
          className="mt-4 inline-block rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  // reduce walks the cart carrying a running total, starting at 0.
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          className="mb-4 flex items-center gap-4 border-b border-slate-200 pb-4"
        >
          <img
            src={item.image}
            alt={item.title}
            className="h-20 w-20 rounded object-cover"
          />

          <div className="flex-1">
            <h2 className="text-lg font-semibold">{item.title}</h2>
            <p className="text-slate-600">${item.price.toFixed(2)} each</p>

            <div className="mt-2 flex items-center gap-2">
              {/* Minus: going to 0 removes the item (see UPDATE_QUANTITY) */}
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: "UPDATE_QUANTITY",
                    product: item,
                    quantity: item.quantity - 1,
                  })
                }
                aria-label={`Decrease quantity of ${item.title}`}
                className="h-8 w-8 rounded border border-slate-300 hover:bg-slate-100"
              >
                −
              </button>
              <span className="w-6 text-center">{item.quantity}</span>
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: "UPDATE_QUANTITY",
                    product: item,
                    quantity: item.quantity + 1,
                  })
                }
                aria-label={`Increase quantity of ${item.title}`}
                className="h-8 w-8 rounded border border-slate-300 hover:bg-slate-100"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => dispatch({ type: "REMOVE_ITEM", product: item })}
                aria-label={`Remove ${item.title} from cart`}
                className="ml-4 text-sm text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          </div>

          <p className="text-lg font-semibold">
            ${(item.price * item.quantity).toFixed(2)}
          </p>
        </div>
      ))}

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => dispatch({ type: "CLEAR_CART" })}
          className="text-sm text-slate-600 hover:underline"
        >
          Clear cart
        </button>
        <p className="text-xl font-bold">Total: ${total.toFixed(2)}</p>
      </div>

      <div className="mt-6 text-right">
        {/* Checkout is a protected route: logged-out users go via /login. */}
        <Link
          to="/checkout"
          className="inline-block rounded bg-green-600 px-6 py-2 font-semibold text-white hover:bg-green-700"
        >
          Proceed to checkout
        </Link>
      </div>
    </div>
  );
}
