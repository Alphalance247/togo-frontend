import React, { useState } from "react";
// import { useDisclosure } from "../../../hooks/useDisclosure";
import SearchPopover from "./SearchPopover";
import Funnel from "@assets/Funnel.png";
import { useQuery } from "@tanstack/react-query";
import { getFinanceData } from "@/services/admin";
import { useSelector } from "react-redux";
const FinanceList = () => {
    const { token } = useSelector((state) => state.user);
  const [order, setOrder] = useState("recent");
    const [query, setQuery] = useState("");
    const { data, isLoading, error } = useQuery({
        queryKey: ["financeAnalytics", order, query],
        queryFn: () => getFinanceData(token, order, query),
    })
    if(data) {
        console.log(data)
    }
    if (error) {
        console.log("Error fetching data:", error);
        }
    
  return (
    <div>
      <table className="min-w-full bg-white rounded-[11px] ">
        <thead>
          <tr className="w-full text-gray-600 text-sm leading-normal">
            <th colSpan="6" className="py-3 px-4 text-left">
              <div className="flex justify-between items-center">
                <div className="flex gap-4 items-end">
                  <h2 className="text-lg font-semibold">Transaction History</h2>
                </div>

                <div className="flex items-center gap-5">
                  <select
                    onChange={(e) => setOrder(e.target.value.toLowerCase())}
                    className="bg-[#F3F3F3] outline-none rounded-lg p-2 text-sm text-[#B1B1B1] font-normal w-[120px] h-10"
                  >
                    <option>Recent</option>
                    <option>Older</option>
                    <option>A-Z</option>
                    <option>Z-A</option>
                  </select>
                  <div className="relative">
                    <SearchPopover query={query} setQuery={setQuery} />
                  </div>
                  <div>
                    <img src={Funnel} alt="" />
                  </div>
                </div>
              </div>
            </th>
          </tr>
          <tr className="w-full text-gray-300 uppercase text-[8.11px] leading-normal">
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Transaction ID
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Date</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">User</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Transaction
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Amount</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Approved status
            </th>
          </tr>
              </thead>
              {isLoading && "Loading..."}
             
      </table>
    </div>
  );
};
export default FinanceList;
