import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";
import { saveSession } from "@/lib/auth-session";
import { normalizeIdentifier } from "@/lib/normalize";
import { setCredentials } from "@/reducers/authReducer";

/**
 * Payload: { identifier: string (email or phone), password: string }
 * Response: { access, refresh, token, user: { id, email, first_name,
 *   last_name, phone_no, user_type, is_verified } }
 */
const login = async ({ identifier, password }) => {
  const res = await axiosInstance.post(ENDPOINTS.AUTH.LOGIN, {
    identifier: normalizeIdentifier(identifier),
    password, // never trim passwords
  });
  return res.data;
};

// POST /v1/auth/sign-in/ — logs the user in: tokens go into cookies and the
// user into Redux (read it with useAuth()).
export const useLogin = () => {
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      saveSession(data);
      dispatch(setCredentials({ user: data?.user ?? null }));
    },
  });
};

export default useLogin;
