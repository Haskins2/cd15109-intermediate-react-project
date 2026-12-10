import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

// Wrap a page in <ProtectedRoute> to require login. If logged out, we send the
// user to /login and remember where they were going in ?returnTo=...
export default function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAuth();
  const location = useLocation();

  if (!isLoggedIn) {
    const returnTo = location.pathname + location.search;
    return (
      <Navigate to={`/login?returnTo=${encodeURIComponent(returnTo)}`} replace />
    );
  }

  return children;
}
