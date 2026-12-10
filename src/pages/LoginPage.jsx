import { useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";
import { DEMO_EMAIL, DEMO_PASSWORD } from "../context/AuthContext.jsx";

// Only allow redirects to paths inside this app ("/checkout"), never to
// another site ("//evil.com" or "https://..."): an "open redirect" guard.
function safeReturnTo(value) {
  if (value && value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }
  return "/";
}

export default function LoginPage() {
  const { login, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const returnTo = safeReturnTo(searchParams.get("returnTo"));

  // Controlled inputs: React state is the single source of truth for the
  // field values, and each keystroke updates it through onChange.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Already logged in (e.g. pressed Back to /login): skip the form.
  if (isLoggedIn) {
    return <Navigate to={returnTo} replace />;
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser's full-page form submit
    if (login(email, password)) {
      // replace: pressing Back afterwards won't land on the login form again.
      navigate(returnTo, { replace: true });
    } else {
      setError("Invalid email or password.");
    }
  }

  return (
    <div className="max-w-sm mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">Log in</h1>
      {returnTo !== "/" && (
        <p className="mb-4 text-slate-600">Please log in to continue.</p>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Log in
        </button>
      </form>

      <p className="mt-4 text-sm text-slate-500">
        Demo account: {DEMO_EMAIL} / {DEMO_PASSWORD}
      </p>
    </div>
  );
}
