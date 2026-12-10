import { Link, useLocation } from "react-router-dom";
import { formatPrice, getCartTotal } from "../utils/cartTotals.js";

export default function OrderConfirmationPage() {
  // The order arrives through router state from CheckoutPage's navigate().
  // Router state is lost if the user opens this URL directly, so handle that.
  const { state } = useLocation();
  const order = state?.order;

  if (!order) {
    return (
      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">No recent order</h1>
        <p className="text-slate-600">
          We couldn&apos;t find an order to show.
        </p>
        <Link to="/" className="mt-4 inline-block text-blue-600 hover:underline">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">Thank you for your order!</h1>
      <p className="text-slate-600 mb-6">
        Order #{order.id} is {order.status}. A confirmation will be sent to{" "}
        {order.customer?.email}.
      </p>

      <ul className="divide-y divide-slate-200 rounded border border-slate-200 bg-white">
        {order.items.map((item) => (
          <li key={item.id} className="flex justify-between p-3">
            <span>
              {item.title} × {item.quantity}
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-right text-xl font-bold">
        Total: {formatPrice(getCartTotal(order.items))}
      </p>

      {order.customer && (
        <div className="mt-6 text-slate-700">
          <h2 className="font-semibold">Shipping to</h2>
          <p>{order.customer.name}</p>
          <p>{order.customer.address}</p>
        </div>
      )}

      <Link
        to="/"
        className="mt-6 inline-block rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
      >
        Continue shopping
      </Link>
    </div>
  );
}
