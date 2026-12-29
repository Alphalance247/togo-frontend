import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Loader2,
  Pencil,
  RefreshCw,
  Search,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ErrorState } from "@/components/ui/error-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useBankAccount } from "@/hooks/useQuery/bank-account/useBankAccount";
import { useBanks } from "@/hooks/useQuery/bank-account/useBanks";
import { useSaveBankAccount } from "@/hooks/useQuery/bank-account/useSaveBankAccount";
import { useVerifyBankAccount } from "@/hooks/useQuery/bank-account/useVerifyBankAccount";
import { getApiErrorMessage } from "@/lib/api-error";
import { cn } from "@/lib/utils";
import { newNotification } from "@/reducers/notificationReducer";
import { EVENT_ORGANIZER_BASE_PATH } from "./event-organizers/navItems";

const settlementInputClass =
  "h-12 px-3.5 py-3 bg-zinc-100 border-0 rounded-[10px] text-neutral-900 text-sm font-normal font-poppins shadow-none focus-visible:ring-1 focus-visible:ring-stone-900";

function EventOrganizerSettlement() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    data: savedAccount,
    isLoading: isLoadingAccount,
    isError: isAccountError,
    error: accountError,
    refetch: refetchAccount,
    isFetching: isRefetchingAccount,
  } = useBankAccount();

  const {
    data: banks = [],
    isLoading: isLoadingBanks,
    isError: isBanksError,
    refetch: refetchBanks,
  } = useBanks();

  const verifyMutation = useVerifyBankAccount();
  const saveMutation = useSaveBankAccount();

  const [isEditing, setIsEditing] = useState(false);
  const [bankPickerOpen, setBankPickerOpen] = useState(false);
  const [bankSearch, setBankSearch] = useState("");

  const [bankCode, setBankCode] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [verifyErrorMsg, setVerifyErrorMsg] = useState("");

  // Tracks the last (bankCode|accountNumber) pair we already verified so we
  // don't re-fire verify unnecessarily.
  const lastVerifiedPairRef = useRef("");

  const showForm = !savedAccount || isEditing;

  const filteredBanks = useMemo(() => {
    const q = bankSearch.trim().toLowerCase();
    if (!q) return banks;
    return banks.filter(
      (b) =>
        b.name.toLowerCase().includes(q) || b.code.toLowerCase().includes(q)
    );
  }, [banks, bankSearch]);

  const runVerification = (nextAccountNumber, nextBankCode) => {
    if (!nextBankCode || nextAccountNumber.length !== 10) return;

    const pairKey = `${nextBankCode}|${nextAccountNumber}`;
    lastVerifiedPairRef.current = pairKey;
    setVerifyErrorMsg("");
    setIsVerified(false);
    setAccountName("");

    verifyMutation.mutate(
      { account_number: nextAccountNumber, bank_code: nextBankCode },
      {
        onSuccess: (data) => {
          // Ignore stale response if user changed inputs mid-flight.
          if (lastVerifiedPairRef.current !== pairKey) return;

          const resolvedName = data?.account_name || "";
          if (data?.status === false || !resolvedName) {
            setVerifyErrorMsg(
              data?.message ||
                data?.detail ||
                "Could not verify this bank account. Check the number and bank."
            );
            setIsVerified(false);
            setAccountName("");
            return;
          }

          setAccountName(resolvedName);
          setIsVerified(true);
          setVerifyErrorMsg("");
        },
        onError: (err) => {
          if (lastVerifiedPairRef.current !== pairKey) return;
          setVerifyErrorMsg(
            getApiErrorMessage(
              err,
              "Unable to verify account. Please check the bank and account number."
            )
          );
          setIsVerified(false);
          setAccountName("");
        },
      }
    );
  };

  // Auto-verify once both bankCode and a 10-digit accountNumber are set.
  useEffect(() => {
    if (!showForm) return;
    if (!bankCode || accountNumber.length !== 10) return;

    const pairKey = `${bankCode}|${accountNumber}`;
    if (lastVerifiedPairRef.current === pairKey) return;

    runVerification(accountNumber, bankCode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bankCode, accountNumber, showForm]);

  const handleStartEdit = () => {
    if (savedAccount) {
      const savedCode = String(savedAccount.bank_code || "");
      const savedNumber = String(savedAccount.account_number || "");
      setBankCode(savedCode);
      setBankName(savedAccount.bank_name || "");
      setAccountNumber(savedNumber);
      setAccountName(savedAccount.account_name || "");
      setIsVerified(Boolean(savedAccount.is_verified && savedAccount.account_name));
      setVerifyErrorMsg("");
      lastVerifiedPairRef.current =
        savedCode && savedNumber.length === 10
          ? `${savedCode}|${savedNumber}`
          : "";
    }
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setVerifyErrorMsg("");
  };

  const handleSelectBank = (bank) => {
    setBankCode(bank.code);
    setBankName(bank.name);
    setBankPickerOpen(false);
    setBankSearch("");
    setVerifyErrorMsg("");

    if (`${bank.code}|${accountNumber}` !== lastVerifiedPairRef.current) {
      setIsVerified(false);
      setAccountName("");
    }
  };

  const handleAccountNumberChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 10);
    setAccountNumber(digitsOnly);
    setVerifyErrorMsg("");

    if (`${bankCode}|${digitsOnly}` !== lastVerifiedPairRef.current) {
      setIsVerified(false);
      setAccountName("");
      if (digitsOnly.length < 10) {
        lastVerifiedPairRef.current = "";
      }
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!bankCode || !bankName) {
      dispatch(
        newNotification({
          message: "Select a bank",
          extraMessage: "Please choose your bank from the list.",
          type: "error",
        })
      );
      return;
    }

    if (accountNumber.length !== 10) {
      dispatch(
        newNotification({
          message: "Invalid account number",
          extraMessage: "Account number must be 10 digits.",
          type: "error",
        })
      );
      return;
    }

    if (!isVerified || !accountName.trim()) {
      dispatch(
        newNotification({
          message: "Account not verified",
          extraMessage: "Please wait for account verification to complete.",
          type: "error",
        })
      );
      return;
    }

    saveMutation.mutate(
      {
        bank_code: bankCode,
        bank_name: bankName,
        account_number: accountNumber,
        account_name: accountName.trim(),
      },
      {
        onSuccess: () => {
          dispatch(
            newNotification({
              message: "Account settlement saved!",
              extraMessage: `${accountName} • ${bankName}`,
              type: "success",
            })
          );
          setIsEditing(false);
        },
        onError: (err) => {
          dispatch(
            newNotification({
              message: "Could not save bank account",
              extraMessage: getApiErrorMessage(err),
              type: "error",
            })
          );
        },
      }
    );
  };

  const canSubmit =
    Boolean(bankCode) &&
    accountNumber.length === 10 &&
    isVerified &&
    Boolean(accountName.trim()) &&
    !verifyMutation.isPending &&
    !saveMutation.isPending;

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="w-full max-w-[440px] mx-auto px-4 pt-6 pb-10 flex-1">
        {/* Top Back Header */}
        <header className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(`${EVENT_ORGANIZER_BASE_PATH}/settings`)}
            aria-label="Back to Settings"
            className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-800" />
          </button>
          <h1 className="text-neutral-900 text-base font-semibold font-poppins leading-6">
            Account Settlement
          </h1>
        </header>

        {/* Loading Saved Account */}
        {isLoadingAccount ? (
          <div className="mt-7 flex flex-col gap-5 animate-pulse" aria-busy="true">
            <div className="h-12 w-full rounded-[10px] bg-zinc-100" />
            <div className="h-12 w-full rounded-[10px] bg-zinc-100" />
            <div className="h-12 w-full rounded-[10px] bg-zinc-100" />
            <div className="h-12 w-full rounded-[10px] bg-zinc-200 mt-2" />
          </div>
        ) : isAccountError ? (
          <div className="mt-7">
            <ErrorState
              title="Couldn't load settlement account"
              description={getApiErrorMessage(accountError)}
              onRetry={refetchAccount}
              isRetrying={isRefetchingAccount}
            />
          </div>
        ) : !showForm && savedAccount ? (
          /* Saved Bank Account Card */
          <section className="mt-7 flex flex-col gap-5">
            <div className="rounded-[14px] bg-stone-900 text-white p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-[10px] bg-stone-800 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5 text-gold-500" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] text-zinc-400 font-poppins">
                      Settlement Bank
                    </p>
                    <p className="text-sm font-semibold font-poppins truncate">
                      {savedAccount.bank_name}
                    </p>
                  </div>
                </div>

                {savedAccount.is_verified && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-medium font-poppins shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified
                  </span>
                )}
              </div>

              <div className="pt-3 border-t border-stone-800 flex flex-col gap-3">
                <div>
                  <p className="text-[11px] text-zinc-400 font-poppins">
                    Account Number
                  </p>
                  <p className="text-lg font-bold tracking-wider font-poppins">
                    {savedAccount.account_number}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-zinc-400 font-poppins">
                    Account Name
                  </p>
                  <p className="text-sm font-semibold font-poppins uppercase">
                    {savedAccount.account_name}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleStartEdit}
              className="w-full py-3 rounded-[10px] border border-stone-900 bg-white hover:bg-zinc-50 text-stone-900 text-sm font-semibold font-poppins inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Pencil className="w-4 h-4" />
              <span>Update Bank Account</span>
            </button>
          </section>
        ) : (
          /* Add / Update Bank Account Form */
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-7 flex flex-col gap-6"
          >
            {/* Bank Name Searchable Dropdown */}
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="bankTrigger"
                className="text-neutral-900 text-sm font-normal font-poppins leading-4"
              >
                Bank Name
              </Label>

              <Popover open={bankPickerOpen} onOpenChange={setBankPickerOpen}>
                <PopoverTrigger asChild>
                  <button
                    id="bankTrigger"
                    type="button"
                    disabled={isLoadingBanks}
                    className={cn(
                      settlementInputClass,
                      "w-full flex items-center justify-between gap-2 text-left disabled:opacity-60"
                    )}
                  >
                    <span
                      className={cn(
                        "truncate",
                        bankName ? "text-neutral-900" : "text-neutral-400"
                      )}
                    >
                      {isLoadingBanks
                        ? "Loading banks..."
                        : bankName || "Select your bank"}
                    </span>
                    {isLoadingBanks ? (
                      <Loader2 className="w-4 h-4 text-neutral-500 animate-spin shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-neutral-500 shrink-0" />
                    )}
                  </button>
                </PopoverTrigger>

                <PopoverContent
                  align="start"
                  className="w-[var(--radix-popover-trigger-width)] p-2 bg-white border border-zinc-200 rounded-[12px] shadow-lg"
                >
                  <div className="relative mb-2">
                    <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={bankSearch}
                      onChange={(e) => setBankSearch(e.target.value)}
                      placeholder="Search bank..."
                      className="w-full h-9 pl-9 pr-3 rounded-[8px] bg-zinc-100 text-sm text-neutral-900 placeholder:text-neutral-400 font-poppins focus:outline-none focus:ring-1 focus:ring-stone-900"
                    />
                  </div>

                  <div className="max-h-56 overflow-y-auto flex flex-col gap-0.5">
                    {filteredBanks.length === 0 ? (
                      <p className="py-4 text-center text-xs text-neutral-500 font-poppins">
                        No banks found.
                      </p>
                    ) : (
                      filteredBanks.map((bank) => {
                        const isSelected = bank.code === bankCode;
                        return (
                          <button
                            key={bank.code}
                            type="button"
                            onClick={() => handleSelectBank(bank)}
                            className={cn(
                              "w-full px-3 py-2 rounded-[8px] text-left text-sm font-poppins flex items-center justify-between gap-2 transition-colors",
                              isSelected
                                ? "bg-stone-900 text-white"
                                : "text-neutral-800 hover:bg-zinc-100"
                            )}
                          >
                            <span className="truncate">{bank.name}</span>
                            {isSelected && <Check className="w-4 h-4 shrink-0" />}
                          </button>
                        );
                      })
                    )}
                  </div>
                </PopoverContent>
              </Popover>

              {isBanksError && (
                <button
                  type="button"
                  onClick={() => refetchBanks()}
                  className="self-start text-xs text-red-600 font-poppins inline-flex items-center gap-1 hover:underline"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Failed to load banks. Tap to retry.</span>
                </button>
              )}
            </div>

            {/* Account Number */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="accountNumber"
                  className="text-neutral-900 text-sm font-normal font-poppins leading-4"
                >
                  Account Number
                </Label>
                <span className="text-[11px] text-neutral-400 font-poppins">
                  {accountNumber.length}/10 digits
                </span>
              </div>
              <Input
                id="accountNumber"
                type="text"
                inputMode="numeric"
                maxLength={10}
                value={accountNumber}
                onChange={handleAccountNumberChange}
                placeholder="0123456789"
                className={settlementInputClass}
              />
            </div>

            {/* Account Name (Auto-populated from Verification) */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <Label
                  htmlFor="accountName"
                  className="text-neutral-900 text-sm font-normal font-poppins leading-4"
                >
                  Account Name
                </Label>

                {verifyMutation.isPending && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 font-poppins">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Verifying...
                  </span>
                )}

                {!verifyMutation.isPending && isVerified && accountName && (
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-600 font-medium font-poppins">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified
                  </span>
                )}
              </div>

              <Input
                id="accountName"
                type="text"
                readOnly
                value={accountName}
                placeholder={
                  verifyMutation.isPending
                    ? "Verifying account..."
                    : "Auto-filled after verification"
                }
                className={cn(
                  settlementInputClass,
                  "cursor-default",
                  isVerified && "bg-emerald-50/70 text-emerald-950 font-medium"
                )}
              />

              {verifyErrorMsg && (
                <div className="flex items-start justify-between gap-2 rounded-[8px] bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-600 font-poppins">
                  <span className="inline-flex items-start gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{verifyErrorMsg}</span>
                  </span>
                  {bankCode && accountNumber.length === 10 && (
                    <button
                      type="button"
                      onClick={() => runVerification(accountNumber, bankCode)}
                      className="font-semibold underline shrink-0"
                    >
                      Retry
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="mt-2 flex flex-col gap-3">
              <button
                type="submit"
                disabled={!canSubmit}
                className="w-full py-3 bg-stone-900 hover:bg-black rounded-[10px] text-white text-base font-medium font-poppins leading-6 inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saveMutation.isPending && (
                  <Loader2 className="w-4 h-4 animate-spin" />
                )}
                <span>
                  {saveMutation.isPending ? "Saving..." : "Confirm"}
                </span>
              </button>

              {savedAccount && (
                <button
                  type="button"
                  disabled={saveMutation.isPending}
                  onClick={handleCancelEdit}
                  className="w-full py-2.5 text-sm font-medium font-poppins text-neutral-500 hover:text-neutral-900 transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        )}
      </main>
    </div>
  );
}

export default EventOrganizerSettlement;
