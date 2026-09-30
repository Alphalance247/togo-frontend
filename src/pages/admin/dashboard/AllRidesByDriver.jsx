import React, { useState } from "react";
import { Layout, SearchPopover } from "./components";
import Funnel from "../../../../assets/Funnel.png";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getDriverRide } from "@/services/admin";
import LoadingTableRows from "./components/LoadingTableRows";
import { Pagination } from "./components/Pagination";
import EmptyTableRows from "./components/EmptyTableRows";
import usePagination from "@mui/material/usePagination/usePagination";
const AllRidesByDriver = () => {
  const rides = [
    {
      id: "12345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "In-progress",
    },
    {
      id: "13345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "14345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "15345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "16345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "17345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "18345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "19345-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "19445-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "19545-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "19645-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
    {
      id: "19745-LAG-789",
      rideDate: { date: "12/12/2023", time: "02:30 AM" },
      pickup: "Gbagada",
      dropOff: "Mushin",
      rideType: "Standard",
      payment: "Cash",
      vehicleType: "Car",
      status: "Completed",
    },
  ];
  const { token } = useSelector((state) => state.user);
  const { driverId } = useParams();
  const [filter, setFilter] = useState("");
  const [query, setQuery] = useState("");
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
    ["allRidesByDriver", token, driverId, filter, query],
    (queryParams) => {
      const { page, pageSize } = queryParams;
      return getDriverRide(token, driverId, filter, query, page, pageSize);
    },
    {
      initialPageSize: 10,
      queryOptions: {
        keepPreviousData: true,
        staleTime: 5 * 60 * 1000,
      },
    }
  );
  return (
    <div>
      <Layout
        pageTitle="All Rides By Driver"
        pageSubtitle="Insight Into Driver Activities"
      >
        <div className="overflow-x-auto rounded-[11px] bg-white">
        <table className="min-w-full">
          <thead>
            <tr className="w-full text-gray-600 text-sm leading-normal">
              <th colSpan="8" className="py-3 px-4 text-left">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <h2 className="text-lg font-semibold">Rides</h2>

                  <div className="flex flex-wrap items-center gap-5">
                    <select
                      onChange={(e) => setFilter(e.target.value.toLowerCase())}
                      className="bg-[#F3F3F3] outline-none rounded-lg p-2 text-sm text-[#B1B1B1] font-normal w-[120px] h-10"
                    >
                      <option>Recent</option>
                      <option>Older</option>
                    </select>
                    <div className="relative">
                      <SearchPopover query={query} setQuery={setQuery} />
                      {/* <CiSearch className="w-7 h-7 text-[#B1B1B1]" /> */}
                    </div>
                    <div>
                      <img src={Funnel} alt="" />
                    </div>
                  </div>
                </div>
              </th>
            </tr>
            <tr className="w-full text-gray-300 uppercase text-[8.11px] leading-normal">
              <th className="py-3 px-4 text-left whitespace-nowrap">Ride ID</th>
              <th className="py-3 px-4 text-left whitespace-nowrap">Date</th>
              <th className="py-3 px-4 text-left whitespace-nowrap">Pick-up</th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Drop-off
              </th>

              <th className="py-3 px-4 text-left whitespace-nowrap">
                Ride Type
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">Payment</th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Vehicle Type
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Ride Status
              </th>
            </tr>
          </thead>
          {isLoading && (
            <tbody>
              <LoadingTableRows />
            </tbody>
          )}
          <tbody className="text-gray-600 text-[10.26px] font-light relative">
            {data?.drivers?.orders.length > 0 ? (
              data?.drivers?.orders.map((rider, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-200 hover:bg-gray-100"
                >
                  <td className="py-2 px-4 text-left whitespace-nowrap">
                    {rider?.id}
                  </td>
                  <td className="py-2 px-4 text-left whitespace-nowrap">
                    {rider?.order_datetime}
                    {/* <div>{rider.r}</div>
                    <div>{rider.rideDate.time}</div> */}
                  </td>
                  <td className="py-2 px-4 text-left whitespace-nowrap">
                    {rider?.route_from}
                  </td>
                  <td className="py-2 px-4 text-left whitespace-nowrap">
                    {rider?.route_to}
                  </td>
                  <td className="py-2 px-4 text-left whitespace-nowrap">
                    {/* What is for ride_type */}
                    {rider?.rideType}
                  </td>
                  <td className="py-2 px-4 text-left whitespace-nowrap">
                    {rider?.ride_price}
                  </td>
                  <td className="py-2 px-4 text-left whitespace-nowrap">
                    {rider?.vehicle?.type}
                  </td>
                  <td
                    className={`px-4 text-center  h-[20px] whitespace-nowrap`}
                  >
                    <p
                      className={`h-7 w-[70px] rounded-lg flex items-center justify-center ${
                        rider.status === "Completed"
                          ? "bg-[#DFF5E0] text-[#218B26]"
                          : "bg-[#FCF8DE] text-[#B09E19]"
                      }`}
                    >
                      {rider?.rider_order_status}
                    </p>
                  </td>
                </tr>
              ))
            ) : (
              <div className="absolute top-0 bottom-0 right-0 left-0 flex items-center justify-center text-gray-500 pb-6">
                <p className="text-[20px] text-center w-full font-normal">
                  No data available
                </p>
              </div>
            )}
            {pagination && pagination?.total > 0 && (
              <EmptyTableRows
                totalItems={data?.drivers?.orders.length}
                showType={showType}
              />
            )}
          </tbody>

          <tfoot>
            <tr>
              <td colSpan="8">
                {pagination && pagination?.total > 0 && (
                  <Pagination
                  showType={showType}
                  handleShowType={handleShowType}
                  total={pagination?.total}
                  per_page={data?.drivers?.orders.length}
                  totalPages={pagination?.totalPages}
                  goToPage={goToPage}
                  nextPage={nextPage}
                  previousPage={previousPage}
                  hasNextPage={pagination?.hasNextPage}
                  hasPreviousPage={pagination?.hasPreviousPage}
                  currentPage={pagination?.currentPage}
                />)}
              </td>
            </tr>
          </tfoot>
        </table>
        </div>
      </Layout>
    </div>
  );
};

export default AllRidesByDriver;
