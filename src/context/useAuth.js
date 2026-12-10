import { createContext, useContext } from "react";

// Same pattern as the cart: a shared container, filled by <AuthProvider>.
export const AuthContext = createContext(null);

// const { user, isLoggedIn, login, logout } = useAuth();
export function useAuth() {
  const value = useContext(AuthContext);
  if (value === null) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return value;
}
