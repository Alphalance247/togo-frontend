import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { newNotification } from "@/reducers/notificationReducer";
import { EVENT_ORGANIZER_BASE_PATH } from "./event-organizers/navItems";

const settlementInputClass =
  "h-12 px-3.5 py-3 bg-zinc-100 border-0 rounded-[10px] text-neutral-900 text-sm font-normal font-poppins shadow-none focus-visible:ring-1 focus-visible:ring-stone-900";

function EventOrganizerSettlement() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [accountNumber, setAccountNumber] = useState("0123456789");
  const [accountName, setAccountName] = useState("Daniel Rasheed");
  const [bankName, setBankName] = useState("GT BANK");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!accountNumber.trim() || !accountName.trim() || !bankName.trim()) {
      dispatch(
        newNotification({
          message: "Missing settlement details",
          extraMessage: "Please fill in account number, account name, and bank name.",
          type: "error",
        })
      );
      return;
    }

    dispatch(
      newNotification({
        message: "Account settlement saved!",
        extraMessage: `${accountName} • ${bankName}`,
        type: "success",
      })
    );
    navigate(`${EVENT_ORGANIZER_BASE_PATH}/settings`);
  };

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

        {/* Settlement Form */}
        <form onSubmit={handleSubmit} noValidate className="mt-7 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Label
              htmlFor="accountNumber"
              className="text-neutral-900 text-sm font-normal font-poppins leading-4"
            >
              Account Number
            </Label>
            <Input
              id="accountNumber"
              type="text"
              inputMode="numeric"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder="0123456789"
              className={settlementInputClass}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label
              htmlFor="accountName"
              className="text-neutral-900 text-sm font-normal font-poppins leading-4"
            >
              Account Name
            </Label>
            <Input
              id="accountName"
              type="text"
              value={accountName}
              onChange={(e) => setAccountName(e.target.value)}
              placeholder="Daniel Rasheed"
              className={settlementInputClass}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label
              htmlFor="bankName"
              className="text-neutral-900 text-sm font-normal font-poppins leading-4"
            >
              Bank Name
            </Label>
            <Input
              id="bankName"
              type="text"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              placeholder="GT BANK"
              className={settlementInputClass}
            />
          </div>

          <button
            type="submit"
            className="mt-2 w-full py-3 bg-stone-900 hover:bg-black rounded-[10px] text-white text-base font-medium font-poppins leading-6 transition-colors"
          >
            Confirm
          </button>
        </form>
      </main>
    </div>
  );
}

export default EventOrganizerSettlement;
