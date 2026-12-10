import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { LOGIN_PATH } from "@/constants/auth";
import { clearSession } from "@/lib/auth-session";
import { clearCredentials } from "@/reducers/authReducer";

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
   * Logs the user out right away: removes the access + refresh token
   * cookies and the saved profile, drops all cached API data, clears Redux,
   * then sends the user to /login.
   */
  const logout = useCallback(
    ({ redirectTo = LOGIN_PATH } = {}) => {
      // Navigate first, so the route guard doesn't save the current page
      // as "go back here after login".
      navigate(redirectTo, { replace: true });
      clearSession();
      queryClient.clear();
      dispatch(clearCredentials());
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
