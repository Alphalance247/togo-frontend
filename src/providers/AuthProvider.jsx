import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { clearSession, getStoredUser, hasSession } from "@/lib/auth-session";
import { clearCredentials, setCredentials } from "@/reducers/authReducer";

/**
 * Restores the logged-in user into Redux when the app loads.
 * Wraps the whole app in src/main.jsx. Read the result with `useAuth()`.
 */
const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const user = getStoredUser();
    if (user && hasSession()) {
      dispatch(setCredentials({ user }));
    } else {
      clearSession(); // drop any half-saved session
      dispatch(clearCredentials());
    }
  }, [dispatch]);

  return children;
};

export default AuthProvider;
