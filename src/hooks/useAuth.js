import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { LOGIN_PATH } from "@/constants/auth";
import { logoutRequest } from "@/hooks/useQuery/auth/useLogout";
import { clearSession } from "@/lib/auth-session";
import { clearCredentials } from "@/reducers/authReducer";
import { updateUser } from "@/reducers/userReducer";

/**
 * Access the logged-in user from anywhere:
 *
 *   const { user, userType, isAuthenticated, logout } = useAuth();
 */
export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, isAuthenticated, isReady } = useSelector((state) => state.auth);

  /**
   * Calls the backend logout endpoint, then always clears cookies,
   * localStorage, TanStack Query cache, and Redux state before redirecting
   * to /login — even if the server token was already expired.
   */
  const logout = useCallback(
    async ({ redirectTo = LOGIN_PATH } = {}) => {
      try {
        await logoutRequest();
      } catch {
        // Always finish local cleanup even if the API call fails or token expired.
      } finally {
        // Navigate first so RequireAuth does not save the current page as `from`.
        navigate(redirectTo, { replace: true });
        clearSession();
        queryClient.clear();
        dispatch(clearCredentials());
        dispatch(updateUser({ token: "", user: "" }));
      }
    },
    [dispatch, navigate, queryClient]
  );

  return {
    user,
    userType: user?.user_type ?? null,
    isAuthenticated,
    isReady,
    logout,
  };
};

export default useAuth;
