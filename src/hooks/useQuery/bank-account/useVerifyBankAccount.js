import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

const verifyBankAccount = async ({ account_number, bank_code }) => {
  const res = await axiosInstance.post(ENDPOINTS.BANK_ACCOUNT.VERIFY_ACCOUNT, {
    account_number: String(account_number).trim(),
    bank_code: String(bank_code).trim(),
  });
  return res.data;
};

// POST /v1/bank-account/verify/ — resolves and returns the verified account_name.
export const useVerifyBankAccount = () => {
  return useMutation({
    mutationFn: verifyBankAccount,
  });
};

export default useVerifyBankAccount;
