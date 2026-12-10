import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";
import { normalizeIdentifier } from "@/lib/normalize";

/**
 * Payload: { identifier: string, otp: string }
 * Response: includes `setup_token`, needed for the confirm step.
 */
const verifyPasswordSetup = async ({ identifier, otp }) => {
  const res = await axiosInstance.post(ENDPOINTS.AUTH.PASSWORD_SETUP_VERIFY, {
    identifier: normalizeIdentifier(identifier),
    otp: otp.trim(),
  });
  return res.data;
};

// POST /v1/auth/password-setup/verify/ — forgot password, step 2:
// checks the OTP and returns a one-time `setup_token`.
export const usePasswordSetupVerify = () => {
  return useMutation({
    mutationFn: verifyPasswordSetup,
  });
};

export default usePasswordSetupVerify;
