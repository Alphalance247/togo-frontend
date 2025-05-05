import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import SearchPopover from "./SearchPopover";
import { useParams } from "react-router-dom";
import { usePagination } from "@/hooks/useQueryPagination";
import { useSelector } from "react-redux";
import { getPassengerRide } from "@/services/admin";
import LoadingTableRows from "./LoadingTableRows";
import EmptyTableRows from "./EmptyTableRows";
import moment from "moment";
import { formatNaira } from "@/lib/money-formatter";
import { Pagination } from "./Pagination";
export const PassengerRides = () => {
  const { userId } = useParams();
  console.log(userId);
  const [status, setStatus] = useState("completed");
  const [search, setSearch] = useState("");
  const { token } = useSelector((state) => state.user);
  const [filteredRides, setFilteredRides] = useState();
  const {
    data,
    pagination,
    isLoading,
    isError,
    error,
    nextPage,
    previousPage,
    goToPage,
    showType,
    handleShowType,
  } = usePagination(
    ["passengerRide", token, userId, filteredRides, search],
    (queryParams) => {
      const { page, pageSize } = queryParams;

      return getPassengerRide(
        token,
        userId,
        filteredRides,
        search,
        page,
        pageSize
      );
    },
    {
      initialPageSize: 10,
    }
  );
  let rides = [];
  if (data?.passengers) {
    rides =
      status === "completed"
        ? data?.passengers?.completed_rides
        : data?.passengers?.cancelled_rides;
  }
  return (
    <div className="bg-white rounded-[11px] rounded-t-3xl pb-6">
      <table className="min-w-full">
        <thead>
          <tr className="w-full text-gray-600 text-sm leading-normal ">
            <th colSpan="6" className="py-3 px-4 text-left">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">Passenger Rides</h2>
                <div className="flex items-center gap-4">
                   <Button
                    className={`${
                      status === ""
                        ? "bg-[#FCF8DE] text-[#1d1d1d] shadow-transparent"
                        : "bg-white text-[#b9b9b9] "
                    } shadow-none `}
                    onClick={() => setStatus("")}
                  >
                  All
                  </Button>
                 <Button
                    className={`${
                      status === "Pending"
                        ? "bg-[#FCF8DE] text-[#1d1d1d] shadow-transparent"
                        : "bg-white text-[#b9b9b9] "
                    } shadow-none `}
                    onClick={() => setStatus("Pending")}
                  >
                    Pending
                  </Button>
                  <Button
                    className={`${
                      status === "completed"
                        ? "bg-[#FCF8DE] text-[#1d1d1d] shadow-transparent"
                        : "bg-white text-[#b9b9b9] "
                    } shadow-none `}
                    onClick={() => setStatus("Completed")}
                  >
                    Completed
                  </Button>
                  <Button
                    className={`${
                      status === "cancelled"
                        ? "bg-[#FCF8DE] text-[#1d1d1d] shadow-transparent"
                        : "bg-white text-[#b9b9b9] "
                    } shadow-none `}
                    onClick={() => setStatus("cancelled")}
                  >
                    Cancelled
                  </Button>
                </div>
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <SearchPopover query={search} setQuery={setSearch} />
                  </div>
                </div>
              </div>
            </th>
          </tr>
          <tr className="w-full text-[#b9b9b9] Capitalize text-[11.11px] leading-normal border-b border-gray-200">
            <th className="py-3 px-4 text-left whitespace-nowrap">Ride ID</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Date</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Pick-up</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Drop-off</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Ride Type</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Payment</th>
          </tr>
        </thead>

        {isLoading && (
          <tbody>
            <LoadingTableRows />
          </tbody>
        )}
        {!isLoading && rides?.length === 0 && (
          <tbody>
            <EmptyTableRows
              totalItems={rides?.length || 0}
              showType={showType}
            />
          </tbody>
        )}
        {!isLoading && rides?.length > 0 && (
          <tbody className="text-gray-600 text-[10.26px] font-light relative">
            {rides?.map((ride) => (
              <tr
                key={ride?.reference}
                className="w-full text-gray-600 text-sm leading-normal border-b border-gray-200"
              >
                <td className="py-3 px-4 text-left whitespace-nowrap">
                  {ride?.reference}
                </td>
                <td className="py-3 px-4 text-left whitespace-nowrap">
                  {moment(ride?.order_datetime).format("DD/MM/YYYY")}
                  {moment(ride?.order_datetime).format("HH:mm")}
                  {/* {ride?.order_datetime} */}
                </td>
                <td className="py-3 px-4 text-left whitespace-nowrap">
                  {ride?.route_from}
                </td>
                <td className="py-3 px-4 text-left whitespace-nowrap">
                  {ride?.route_to}
                </td>
                <td className="py-3 px-4 text-left whitespace-nowrap">
                  {formatNaira(ride?.rider_price)}
                </td>
                <td className="py-3 px-4 text-left whitespace-nowrap">
                  {ride?.payment_type}
                </td>
              </tr>
            ))}
          </tbody>
              )}
              <tfoot>
                  <tr>
                      <td colSpan="6">
                          <Pagination
                              showType={showType}
                              handleShowType={handleShowType}
                              total={pagination?.total}
                              per_page={rides?.length}
                              totalPages={pagination?.totalPages}
                              gotoPage={goToPage}
                              nextPage={nextPage}
                              previousPage={previousPage}
                              hasNextPage={pagination?.hasNextPage}
                              hasPreviousPage={pagination?.hasPreviousPage}
                                currentPage={pagination?.currentPage}
                          />

                      </td>
            </tr>
              </tfoot>
      </table>
    </div>
  );
};
