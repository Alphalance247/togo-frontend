import React, { useState } from "react";
import { Layout, ScrollMenu, SearchPopover } from "./components";
import Funnel from "../../../../assets/Funnel.png";
import { CiSearch } from "react-icons/ci";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getDriverRide } from "@/services/admin";
import LoadingTableRows from "./components/LoadingTableRows";
import useScrollPagination from "@/hooks/usePagination";
import EmptyTableRows from "./components/EmptyTableRows";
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
  const { data, isLoading, error } = useQuery({
    queryKey: ["driverRides", driverId, filter, query],
    queryFn: () => getDriverRide(token, driverId, filter, query),
    onError: (error) => {
      console.error("Error fetching driver rides data:", error);
    },
  });
  let orders = [];
  if (data) {
    orders = data?.data?.drivers?.orders;
    // orders = data;
  }
  const { currentItems, currentPage, totalPages, handleNext, handlePrevious } =
    useScrollPagination(orders, data?.pagination?.per_page);
  return (
    <div>
      <Layout
        pageTitle="All Rides By Driver"
        pageSubtitle="Insight Into Driver Activities"
      >
        <table className="min-w-full bg-white rounded-[11px] ">
          <thead>
            <tr className="w-full text-gray-600 text-sm leading-normal">
              <th colSpan="8" className="py-3 px-4 text-left">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold">Rides</h2>

                  <div className="flex items-center gap-5">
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
            {currentItems.length > 0 ? (
              currentItems.map((rider, index) => (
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
              <div className="absolute top-0 bottom-0 right-0 left-0 flex items-center justify-center text-gray-500">
                <p className="text-[20px] text-center w-full font-normal">
                  No data available
                </p>
              </div>
            )}
            {currentItems.length > 0 && (
              <EmptyTableRows totalItems={currentItems.length} />
            )}
          </tbody>

          <tfoot>
            <tr>
              <td colSpan="8">
                <div className="w-full flex justify-between items-center bg-white py-3 px-4">
                  <ScrollMenu
                    onNext={handleNext}
                    onPrevious={handlePrevious}
                    currentPage={currentPage}
                    canGoNext={currentPage < totalPages}
                    canGoPrevious={currentPage > 1}
                  />
                  {/* <button className="border border-gray-300 rounded-lg p-2 text-sm">
                    Scroll
                  </button> */}
                  <div className="text-right text-[11.11px]">
                    {data && data?.pagination?.total} results
                  </div>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </Layout>
    </div>
  );
};

export default AllRidesByDriver;
