import { useEffect, useReducer } from "react";
import { authReducer, initialAuthState } from "./authReducer.js";
import { AuthContext } from "./useAuth.js";

// Mock auth: there's no real backend, so we check against one demo account.
export const DEMO_EMAIL = "demo@example.com";
export const DEMO_PASSWORD = "password";

// sessionStorage (not localStorage): the login lasts until the tab is closed,
// which is a safer default for "who is signed in" than keeping it forever.
const STORAGE_KEY = "auth";

function loadAuth() {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialAuthState;
  } catch {
    return initialAuthState;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialAuthState, loadAuth);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  // Returns true/false so the login form can show an error message.
  function login(email, password) {
    const ok =
      email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD;
    if (ok) {
      dispatch({ type: "LOGIN", user: { email: DEMO_EMAIL } });
    }
    return ok;
  }

  function logout() {
    dispatch({ type: "LOGOUT" });
  }

  const value = {
    user: state.user,
    isLoggedIn: state.user !== null,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
