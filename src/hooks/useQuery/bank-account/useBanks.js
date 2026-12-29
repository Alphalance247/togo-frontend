import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { ENDPOINTS } from "@/hooks/endpoints";

export const BANKS_QUERY_KEY = ["banks"];

const normalizeBanks = (raw) => {
  let list = raw;
  if (raw && !Array.isArray(raw)) {
    list = raw.results ?? raw.data ?? [];
  }
  if (!Array.isArray(list)) return [];

  // Backend may return a nested array: [[{ name, code, ... }]]
  const flat = list.flat(2);
  const seen = new Set();

  return flat
    .filter((bank) => {
      if (!bank || !bank.code || !bank.name) return false;
      if (bank.active === false) return false;
      const key = String(bank.code);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((bank) => ({
      code: String(bank.code),
      name: String(bank.name),
      slug: bank.slug || "",
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
};

const fetchBanks = async () => {
  const res = await axiosInstance.get(ENDPOINTS.BANK_ACCOUNT.LIST_BANKS);
  return normalizeBanks(res.data);
};

// GET /v1/banks/ — Nigerian banks list with Paystack bank codes.
export const useBanks = () => {
  return useQuery({
    queryKey: BANKS_QUERY_KEY,
    queryFn: fetchBanks,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
};

export default useBanks;
