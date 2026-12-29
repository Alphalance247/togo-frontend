import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";
import { BANK_ACCOUNT_QUERY_KEY } from "./useBankAccount";

const saveBankAccount = async ({
  bank_code,
  bank_name,
  account_number,
  account_name,
}) => {
  const res = await axiosInstance.post(ENDPOINTS.BANK_ACCOUNT.SAVE_ACCOUNT, {
    bank_code: String(bank_code).trim(),
    bank_name: String(bank_name).trim(),
    account_number: String(account_number).trim(),
    account_name: String(account_name).trim(),
  });
  return res.data;
};

// POST /v1/bank-account/ — saves or updates the user's settlement bank account.
export const useSaveBankAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveBankAccount,
    onSuccess: (saved) => {
      if (saved && saved.account_number) {
        queryClient.setQueryData(BANK_ACCOUNT_QUERY_KEY, saved);
      }
      queryClient.invalidateQueries({ queryKey: BANK_ACCOUNT_QUERY_KEY });
    },
  });
};

export default useSaveBankAccount;
