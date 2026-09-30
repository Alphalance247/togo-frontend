import React, { useEffect, useState } from "react";
// import { useDisclosure } from "../../../hooks/useDisclosure";
import SearchPopover from "./SearchPopover";
import FilterPopover from "./FilterPopover";
import Funnel from "@assets/Funnel.png";
import { getFinanceData } from "@/services/admin";
import { useSelector } from "react-redux";
import { usePagination } from "@/hooks/useQueryPagination";
import { Pagination } from "./Pagination";
import LoadingTableRows from "./LoadingTableRows";
import EmptyTableRows from "./EmptyTableRows";
import moment from "moment";
import { formatNaira } from "@/lib/money-formatter";

const FinanceList = () => {
  const { token } = useSelector((state) => state.user);
  const [order, setOrder] = useState("recent");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState([
    {
      id: "start_date",
      label: "Start Date",
      type: "date",
      selected: null
    },
    {
      id: "end_date",
      label: "End Date",
      type: "date",
      selected: null
    },
    {
      id: "revenue_by_payment_method",
      label: "Payment Method",
      type: "select",
      options: [
        { value: "card", label: "Card" },
        { value: "cash", label: "Cash" }
      ],
      selected: "",
      placeholder: "Sort by payment method"
    },
    {
      id:"revenue_by_city",
      label: "City",
      type:"text",
      selected: "",
      placeholder: "Sort by city"
    }
  ]);
const handleFilterChange = (updatedFilters) => {
    setFilters(updatedFilters);
    // You could process the filters here before passing to the API
  };

  // Build filter query params for API call
  const getFilterParams = () => {
    const params = {};
    
    filters.forEach(filter => {
      if (filter.selected) {
        // Handle date differently
        if (filter.type === 'date') {
          params[filter.id] = moment(filter.selected).format("YYYY-MM-DD");
        } else {
          params[filter.id] = filter.selected;
        }
      }
    });
    
    return params;
  };
useEffect(() => {
  getFilterParams();
  console.log("Filters updated:", filters);
  console.log("Filter params for API:", getFilterParams());
}, [filters]);
  const {
    data,
    pagination,
    isLoading,
    isError,
    error,
    nextPage,
    previousPage,
    goToPage,
    changePageSize,
    showType,
    handleShowType,
  } = usePagination(
    ["finance", token, query,getFilterParams()],
    (queryParams) => {
      const { page, pageSize } = queryParams;
      return getFinanceData(token,  query, page, pageSize, getFilterParams());
    },
    {
      initialPageSize: 10,
     
    }
  );
 
  return (
    <div className="overflow-x-auto rounded-[11px] bg-white">
      <table className="min-w-full">
        <thead>
          <tr className="w-full text-gray-600 text-sm leading-normal">
            <th colSpan="6" className="py-3 px-4 text-left">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <div className="flex gap-4 items-end">
                  <h2 className="text-lg font-semibold">Transaction History</h2>
                </div>

                <div className="flex flex-wrap items-center gap-5">
                  {/* <select
                    onChange={(e) => setOrder(e.target.value.toLowerCase())}
                    className="bg-[#F3F3F3] outline-none rounded-lg p-2 text-sm text-[#B1B1B1] font-normal w-[120px] h-10"
                  >
                    <option>Recent</option>
                    <option>Older</option>
                    <option>A-Z</option>
                    <option>Z-A</option>
                  </select> */}
                  <div className="relative">
                    <SearchPopover query={query} setQuery={setQuery} />
                  </div>
                  <div className="relative">
                    <FilterPopover 
                      filters={filters} 
                      onFilterChange={handleFilterChange} 
                    />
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
        {isLoading && (
          <tbody>
            <LoadingTableRows />
          </tbody>
        )}
        {!isLoading && (
          <tbody className="text-gray-600 text-sm font-light relative">
            {data?.finance?.length > 0 ? (
              data?.finance?.map((item, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-200 hover:bg-gray-100"
                >
                  <td className="py-3 px-4 whitespace-nowrap">
                    {item?.transaction_id}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    {moment(item?.timestamp).format("DD/MM/YYYY")}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    {item?.full_name}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap  ">
                    <div className="flex gap-2.5 items-center">
                      <i
                        className={`flex items-center justify-center w-6 h-6 rounded-[100px]  p-1.5 ${
                          item?.transaction_type === "Ride Payment"
                            ? "!bg-[#FBE7E7]"
                            : "bg-[#EAF8EB]"
                        }`}
                      >
                        {item?.transaction_type === "Ride Payment" ? (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                          >
                            <path
                              d="M10.25 11.375H1.75C1.545 11.375 1.375 11.205 1.375 11C1.375 10.795 1.545 10.625 1.75 10.625H10.25C10.455 10.625 10.625 10.795 10.625 11C10.625 11.205 10.455 11.375 10.25 11.375Z"
                              fill="#A30D0D"
                            />
                            <path
                              d="M9.49973 9.12522C9.40473 9.12522 9.30973 9.09022 9.23473 9.01522L2.23473 2.01521C2.08973 1.87021 2.08973 1.63021 2.23473 1.48521C2.37973 1.34021 2.61973 1.34021 2.76473 1.48521L9.76473 8.48522C9.90973 8.63022 9.90973 8.87022 9.76473 9.01522C9.68973 9.09022 9.59473 9.12522 9.49973 9.12522Z"
                              fill="#A30D0D"
                            />
                            <path
                              d="M2.5 7.26C2.295 7.26 2.125 7.09 2.125 6.885V1.75C2.125 1.545 2.295 1.375 2.5 1.375H7.635C7.84 1.375 8.01 1.545 8.01 1.75C8.01 1.955 7.84 2.125 7.635 2.125H2.875V6.885C2.875 7.09 2.705 7.26 2.5 7.26Z"
                              fill="#A30D0D"
                            />
                          </svg>
                        ) : (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                          >
                            <path
                              d="M2.355 9.09521C2.405 9.11521 2.45 9.12521 2.5 9.12521H7.635C7.84 9.12521 8.01 8.95521 8.01 8.75021C8.01 8.54521 7.84 8.37521 7.635 8.37521H3.405L9.765 2.01521C9.91 1.87021 9.91 1.63021 9.765 1.48521C9.62 1.34021 9.38 1.34021 9.235 1.48521L2.875 7.84521V3.61521C2.875 3.41021 2.705 3.24021 2.5 3.24021C2.295 3.24021 2.125 3.41021 2.125 3.61521V8.75021C2.125 8.80021 2.135 8.84521 2.155 8.89522C2.19 8.98522 2.265 9.06021 2.355 9.09521Z"
                              fill="#218B26"
                            />
                            <path
                              d="M10.25 10.625H1.75C1.545 10.625 1.375 10.795 1.375 11C1.375 11.205 1.545 11.375 1.75 11.375H10.25C10.455 11.375 10.625 11.205 10.625 11C10.625 10.795 10.455 10.625 10.25 10.625Z"
                              fill="#218B26"
                            />
                          </svg>
                        )}
                      </i>
                      <p>{item?.transaction_type}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    {formatNaira(item?.amount)}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    {item?.status}
                  </td>
                </tr>
              ))
            ) : (
              <div className="absolute top-0 bottom-0 right-0 left-0 flex items-center justify-center text-gray-500">
                <p className="text-[20px] text-center w-full font-normal">
                  No data available
                </p>
              </div>
            )}
            {pagination && pagination?.total > 0 && (
              <EmptyTableRows
                totalItems={data?.finance?.length || 0}
                showType={showType}
              />
            )}
          </tbody>
        )}
        <tfoot>
          <tr>
            <td colSpan="6" className="py-3 px-4">
              {pagination && pagination?.total > 0 && (
                <Pagination
                  total={pagination?.total}
                 
                  currentPage={pagination?.currentPage}
                  per_page={data?.finance?.length}
                  totalPages={pagination?.totalPages}
                  showType={showType}
                  handleShowType={handleShowType}
                  goToPage={goToPage}
                  nextPage={nextPage}
                  previousPage={previousPage}
                  hasNextPage={pagination?.hasNextPage}
                  hasPreviousPage={pagination?.hasPreviousPage}
                  
                />
              )}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};
export default FinanceList;
