import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

/**
 * Payload: { email: string }
 */
const resendRegistrationOtp = async ({ email }) => {
  const res = await axiosInstance.post(
    ENDPOINTS.AUTH.RESEND_REGISTRATION_OTP,
    { email: email.trim().toLowerCase() }
  );
  return res.data;
};

// POST /v1/auth/resend-registration-otp/ — emails a new sign-up OTP.
export const useResendRegistrationOtp = () => {
  return useMutation({
    mutationFn: resendRegistrationOtp,
  });
};

export default useResendRegistrationOtp;
