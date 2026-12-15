import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";
import { getRefreshToken } from "@/lib/cookies";

/**
 * POST /v1/auth/logout/ — invalidates the current session on the backend.
 * Sends `{ refresh }` when a refresh token cookie is present so JWT
 * blacklisting endpoints can revoke it.
 */
export const logoutRequest = async () => {
  const refresh = getRefreshToken();
  const payload = refresh ? { refresh } : {};
  const res = await axiosInstance.post(ENDPOINTS.AUTH.LOGOUT, payload);
  return res.data;
};

export const useLogout = () => {
  return useMutation({
    mutationFn: logoutRequest,
  });
};

export default useLogout;
