import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

/**
 * Payload (all strings unless noted):
 *   email, user_type, first_name, last_name, phone_number, state, lga,
 *   password, password2, user_picture (File, optional)
 */
const registerUser = async (payload) => {
  // Sent as multipart/form-data so a profile picture can be included.
  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    formData.append(key, typeof value === "string" ? value.trim() : value);
  });
  formData.set("email", payload.email.trim().toLowerCase());
  // Never trim passwords: spaces may be intentional.
  formData.set("password", payload.password);
  formData.set("password2", payload.password2);

  const res = await axiosInstance.post(ENDPOINTS.AUTH.REGISTER, formData);
  return res.data;
};

// POST /v1/auth/register/ — creates a new account (any user type) and
// triggers the email verification OTP.
export const useRegister = () => {
  return useMutation({
    mutationFn: registerUser,
  });
};

export default useRegister;
