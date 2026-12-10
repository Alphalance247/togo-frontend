import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";
import { saveSession } from "@/lib/auth-session";
import { setCredentials } from "@/reducers/authReducer";

/**
 * Payload: { email: string, otp: string }
 * Response: { message, tokens: { access, refresh }, user: { id, email,
 *   first_name, last_name, phone_no, user_type, is_verified } }
 */
const verifyRegistration = async ({ email, otp }) => {
  const res = await axiosInstance.post(ENDPOINTS.AUTH.VERIFY_REGISTRATION, {
    email: email.trim().toLowerCase(),
    otp: otp.trim(),
  });
  return res.data;
};

// POST /v1/auth/verify-registration/ — confirms the sign-up OTP. On success
// the user is logged in: tokens go into cookies, the user into Redux.
export const useVerifyRegistration = () => {
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: verifyRegistration,
    onSuccess: (data) => {
      saveSession(data);
      dispatch(setCredentials({ user: data?.user ?? null }));
    },
  });
};

export default useVerifyRegistration;
