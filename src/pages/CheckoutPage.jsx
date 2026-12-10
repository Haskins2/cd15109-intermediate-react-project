import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useCart } from "../context/useCart.js";
import { useAuth } from "../context/useAuth.js";
import { submitOrder } from "../api/orders.js";
import { formatPrice, getCartTotal } from "../utils/cartTotals.js";
import { validateCheckout } from "../utils/validateCheckout.js";

export default function CheckoutPage() {
  const { cart, dispatch } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // One state object for the whole form; pre-fill email from the login.
  const [form, setForm] = useState({
    name: "",
    email: user?.email ?? "",
    address: "",
  });
  const [errors, setErrors] = useState({});

  // useMutation gives us mutate() plus status flags (isPending, isError...).
  const mutation = useMutation({
    mutationFn: submitOrder,
    onSuccess: (order) => {
      dispatch({ type: "CLEAR_CART" });
      // Pass the created order to the confirmation page via router state.
      navigate("/order-confirmation", { replace: true, state: { order } });
    },
  });

  // Nothing to check out. Only while the mutation is idle: after a successful
  // order the cart is cleared on purpose, and we must not bounce to /cart.
  if (cart.length === 0 && mutation.isIdle) {
    return <Navigate to="/cart" replace />;
  }

  const total = getCartTotal(cart);

  // One change handler for every input, keyed by the input's name attribute.
  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateCheckout(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    mutation.mutate({
      items: cart.map(({ id, title, price, quantity }) => ({
        id,
        title,
        price,
        quantity,
      })),
      customer: {
        name: form.name.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
      },
    });
  }

  const fields = [
    { name: "name", label: "Full name", type: "text", autoComplete: "name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
    {
      name: "address",
      label: "Shipping address",
      type: "text",
      autoComplete: "street-address",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      <div className="grid gap-8 md:grid-cols-2">
        <section aria-labelledby="summary-heading">
          <h2 id="summary-heading" className="text-lg font-semibold mb-3">
            Order summary
          </h2>
          <ul className="divide-y divide-slate-200 rounded border border-slate-200 bg-white">
            {cart.map((item) => (
              <li key={item.id} className="flex justify-between p-3">
                <span>
                  {item.title} × {item.quantity}
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-right text-xl font-bold">
            Total: {formatPrice(total)}
          </p>
          <Link to="/cart" className="text-sm text-blue-600 hover:underline">
            Edit cart
          </Link>
        </section>

        <section aria-labelledby="details-heading">
          <h2 id="details-heading" className="text-lg font-semibold mb-3">
            Your details
          </h2>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {fields.map((field) => (
              <div key={field.name}>
                <label
                  htmlFor={field.name}
                  className="block text-sm font-medium"
                >
                  {field.label}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  value={form[field.name]}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors[field.name])}
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
                />
                {errors[field.name] && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors[field.name]}
                  </p>
                )}
              </div>
            ))}

            {mutation.isError && (
              <p role="alert" className="text-sm text-red-600">
                Could not place your order: {mutation.error.message}
              </p>
            )}

            <button
              type="submit"
              disabled={mutation.isPending}
              className="w-full rounded bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
            >
              {mutation.isPending ? "Placing order…" : "Place order"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
