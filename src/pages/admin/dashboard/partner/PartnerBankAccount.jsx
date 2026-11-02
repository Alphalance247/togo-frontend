import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getBankAccount,
  saveBankAccount,
  getBanks,
  verifyBankAccount,
} from "@/services/partner";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export default function PartnerBankAccount() {
  const { token } = useSelector((s) => s.user);
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ["bankAccount", token],
    queryFn: () => getBankAccount(token),
  });
  const { data: banks = [] } = useQuery({
    queryKey: ["banks", token],
    queryFn: () => getBanks(token),
  });

  const [form, setForm] = useState({
    bank_name: "",
    bank_code: "",
    account_number: "",
    account_name: "",
  });
  const [verified, setVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState("");
  const [bankSearch, setBankSearch] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (data) {
      setForm({
        bank_name: data.bank_name || "",
        bank_code: data.bank_code || "",
        account_number: data.account_number || "",
        account_name: data.account_name || "",
      });
      setVerified(!!data.is_verified);
    }
  }, [data]);

  const filteredBanks = banks.filter((b) =>
    b.name.toLowerCase().includes(bankSearch.toLowerCase())
  );

  const selectedBank = banks.find((b) => b.code === form.bank_code);

  const onBankChange = (bank) => {
    setForm((f) => ({
      ...f,
      bank_code: bank.code,
      bank_name: bank.name,
    }));
    setVerified(false);
    setOpen(false);
    setBankSearch("");
  };

  const handleVerify = async () => {
    setVerifying(true);
    setVerifyError("");
    try {
      const res = await verifyBankAccount(token, {
        account_number: form.account_number,
        bank_code: form.bank_code,
      });
      if (res?.status) {
        setForm((f) => ({ ...f, account_name: res.account_name || f.account_name }));
        setVerified(true);
      } else {
        setVerified(false);
        setVerifyError(res?.message || "Verification failed");
      }
    } catch (err) {
      setVerified(false);
      setVerifyError(err?.message || "Verification failed");
    } finally {
      setVerifying(false);
    }
  };

  const mutation = useMutation({
    mutationFn: (payload) => saveBankAccount(token, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bankAccount"] }),
  });

  const submit = (e) => {
    e.preventDefault();
    if (!verified) {
      setVerifyError("Please verify the account before saving.");
      return;
    }
    mutation.mutate(form);
  };

  return (
    <div className="bg-white p-4 rounded mt-4">
      <h2 className="font-semibold mb-2">Payout Bank Account</h2>
      <p className="text-sm text-gray-500 mb-3">
        Select your bank and enter your account number, then fetch account details before saving.
      </p>
      <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <DropdownMenu open={open} onOpenChange={setOpen}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full justify-between">
              {selectedBank ? selectedBank.name : "Select bank"}
              <ChevronDown className="h-4 w-4 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[--radix-dropdown-menu-trigger-width]">
            <div className="p-2">
              <Input
                placeholder="Search bank..."
                value={bankSearch}
                onChange={(e) => setBankSearch(e.target.value)}
              />
            </div>
            <DropdownMenuSeparator />
            <div className="max-h-60 overflow-y-auto">
              {filteredBanks.map((b) => (
                <DropdownMenuItem key={b.code} onSelect={() => onBankChange(b)}>
                  {b.name}
                </DropdownMenuItem>
              ))}
              {filteredBanks.length === 0 && (
                <div className="px-2 py-1.5 text-sm text-muted-foreground">
                  No bank found.
                </div>
              )}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
        <input
          className="border rounded p-2 text-sm"
          placeholder="Account number"
          value={form.account_number}
          onChange={(e) => {
            setForm({ ...form, account_number: e.target.value });
            setVerified(false);
          }}
        />
        {verified && (
          <input
            className="border rounded p-2 text-sm"
            placeholder="Account name"
            value={form.account_name}
            readOnly
          />
        )}
        <div className="md:col-span-2 flex items-center gap-3">
          <button
            type="button"
            onClick={handleVerify}
            disabled={verifying || !form.bank_code || !form.account_number}
            className="px-4 py-2 rounded border text-sm"
          >
            {verifying ? "Verifying..." : "Fetch Account Details"}
          </button>
          {verified && <span className="text-sm text-green-600">Verified</span>}
          {verifyError && <span className="text-sm text-red-600">{verifyError}</span>}
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={mutation.isPending || !verified}
            className="px-4 py-2 rounded bg-black text-white text-sm"
          >
            {mutation.isPending ? "Saving..." : "Save Bank Account"}
          </button>
          {mutation.isSuccess && (
            <span className="ml-3 text-sm text-green-600">Saved</span>
          )}
          {mutation.isError && (
            <span className="ml-3 text-sm text-red-600">
              {mutation.error?.message || "Failed"}
            </span>
          )}
          {data?.is_verified && !mutation.isSuccess && (
            <span className="ml-3 text-sm text-green-600">Verified</span>
          )}
        </div>
      </form>
    </div>
  );
}
