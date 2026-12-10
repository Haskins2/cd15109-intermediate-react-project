// Pure reducer for auth state: { user: null } when logged out,
// { user: { email } } when logged in.
export const initialAuthState = { user: null };

export function authReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return { user: action.user };
    case "LOGOUT":
      return { user: null };
    default:
      return state;
  }
}
