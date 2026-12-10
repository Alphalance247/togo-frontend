import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

/**
 * Payload: { setup_token: string, password: string, password2: string }
 */
const confirmPasswordSetup = async ({ setup_token, password, password2 }) => {
  const res = await axiosInstance.post(ENDPOINTS.AUTH.PASSWORD_SETUP_CONFIRM, {
    setup_token,
    password, // never trim passwords
    password2,
  });
  return res.data;
};

// POST /v1/auth/password-setup/confirm/ — forgot password, step 3:
// sets the new password using the `setup_token` from the verify step.
export const usePasswordSetupConfirm = () => {
  return useMutation({
    mutationFn: confirmPasswordSetup,
  });
};

export default usePasswordSetupConfirm;
