import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";
import { normalizeIdentifier } from "@/lib/normalize";

/**
 * Payload: { identifier: string (email or phone) }
 */
const requestPasswordSetup = async ({ identifier }) => {
  const res = await axiosInstance.post(ENDPOINTS.AUTH.PASSWORD_SETUP_REQUEST, {
    identifier: normalizeIdentifier(identifier),
  });
  return res.data;
};

// POST /v1/auth/password-setup/request/ — forgot password, step 1:
// sends a reset OTP. Also used for "Resend Code".
export const usePasswordSetupRequest = () => {
  return useMutation({
    mutationFn: requestPasswordSetup,
  });
};

export default usePasswordSetupRequest;
