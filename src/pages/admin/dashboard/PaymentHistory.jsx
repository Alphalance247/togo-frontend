import { ChevronLeft, Download } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { newNotification } from "@/reducers/notificationReducer";

const PAYMENT_RECORDS = [
  {
    id: "pay-1",
    name: "Sodiq Olamilekan",
    email: "sodiqolamiekan@gmail.com",
    amount: "N34,600",
    status: "Paid",
  },
  {
    id: "pay-2",
    name: "Soliu Alley",
    email: "Soliu@gmail.com",
    amount: "N45,200",
    status: "Paid",
  },
  {
    id: "pay-3",
    name: "Alley Agbolahan",
    email: "Fresh.dev@gmail.com",
    amount: "N27,800",
    status: "Pending",
  },
  {
    id: "pay-4",
    name: "Morizuq Oladipupo",
    email: "Morizuq@gmail.com",
    amount: "N50,000",
    status: "Pending",
  },
  {
    id: "pay-5",
    name: "Quwaysim Muhd",
    email: "Quwaysim@gmail.com",
    amount: "N38,900",
    status: "Paid",
  },
  {
    id: "pay-6",
    name: "Toheeb Dapson",
    email: "Dapson@gmail.com",
    amount: "N32,500",
    status: "Pending",
  },
];

function PaymentHistory() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleExportCsv = () => {
    const header = ["Name", "Email", "Amount", "Status"];
    const rows = PAYMENT_RECORDS.map((item) => [
      `"${item.name.replace(/"/g, '""')}"`,
      `"${item.email.replace(/"/g, '""')}"`,
      `"${item.amount}"`,
      `"${item.status}"`,
    ]);
    const csvContent = [header.join(","), ...rows.map((r) => r.join(","))].join(
      "\n"
    );

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "payment-history.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    dispatch(
      newNotification({
        message: "CSV exported",
        extraMessage: "payment-history.csv downloaded.",
        type: "success",
      })
    );
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <main className="w-full max-w-[440px] mx-auto px-4 pt-5 pb-10 flex-1">
        {/* Top Header */}
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="w-10 h-10 shrink-0 rounded-[10px] border border-zinc-400 bg-white flex items-center justify-center hover:bg-gray-50 active:scale-95 transition"
            >
              <ChevronLeft className="w-5 h-5 text-zinc-800" />
            </button>
            <h1 className="text-black text-xl font-semibold font-poppins truncate">
              Payment History
            </h1>
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="h-8 px-3.5 rounded-[10px] bg-stone-900 hover:bg-black text-white text-xs font-normal font-poppins inline-flex items-center gap-1.5 shrink-0 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </header>

        {/* Payment Records List */}
        <section aria-label="Commission payment history" className="mt-7 flex flex-col gap-4">
          {PAYMENT_RECORDS.map((record) => {
            const isPaid = record.status === "Paid";
            return (
              <article
                key={record.id}
                className="px-4 py-5 bg-gray-50 rounded-[10px] border border-gray-300 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <h2 className="text-zinc-900 text-base font-medium truncate">
                      {record.name}
                    </h2>
                    <p className="text-neutral-600 text-sm font-normal truncate">
                      {record.email}
                    </p>
                  </div>

                  <span
                    className={cn(
                      "px-4 py-2 rounded-[10px] text-sm font-medium shrink-0",
                      isPaid
                        ? "bg-emerald-100/60 text-green-600"
                        : "bg-zinc-100 text-neutral-400"
                    )}
                  >
                    {record.status}
                  </span>
                </div>

                <p className="text-black text-lg font-semibold">
                  {record.amount}
                </p>
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
}

export default PaymentHistory;
