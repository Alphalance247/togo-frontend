import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

export const BANK_ACCOUNT_QUERY_KEY = ["bank-account"];

const fetchBankAccount = async () => {
  try {
    const res = await axiosInstance.get(ENDPOINTS.BANK_ACCOUNT.GET_ACCOUNT);
    const data = res.data;
    if (!data || !data.account_number) {
      return null;
    }
    return data;
  } catch (error) {
    // Backend returns 404 { "detail": "No bank account" } when none is saved yet.
    if (error?.response?.status === 404) {
      return null;
    }
    throw error;
  }
};

// GET /v1/bank-account/ — returns the user's saved settlement account, or null if none.
export const useBankAccount = () => {
  return useQuery({
    queryKey: BANK_ACCOUNT_QUERY_KEY,
    queryFn: fetchBankAccount,
    retry: (failureCount, error) => {
      if (error?.response?.status === 404) return false;
      return failureCount < 2;
    },
  });
};

export default useBankAccount;
