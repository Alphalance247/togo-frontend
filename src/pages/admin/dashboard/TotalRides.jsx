import React, { useState } from "react";
import Funnel from "../../../../assets/Funnel.png";
import { CiSearch } from "react-icons/ci";
import { useQuery } from "@tanstack/react-query";
import { Layout, ScrollMenu, LoadingTableRows } from "./components";
import { useSelector } from "react-redux";
import { getTotalRidesData } from "@/services/admin";

import { SearchPopover } from "./components";
import { formatLastLogin } from "@/utils";
import useScrollPagination from "@/hooks/usePagination";
import EmptyTableRows from "./components/EmptyTableRows";

const TotalRides = () => {
  const { token } = useSelector((state) => state.user);
  const [order, setOrder] = useState("recent");
  const [query, setQuery] = useState("");

  const { data, isLoading, error } = useQuery({
    queryKey: ["totalRidesData", order, query],
    queryFn: () => getTotalRidesData(token, order, query),
  });

  let rides = [];

  console.log(data)

  if (data) {
    rides = data.rides_list.rides;
  }

  const { currentItems, currentPage, totalPages, handleNext, handlePrevious } =
    useScrollPagination(rides);

  return (
    <div>
      <Layout
        pageTitle="Total Rides"
        pageSubtitle="Insights and Metrics on Ride Performance"
      >
        <table className="min-w-full bg-white rounded-[11px] h-[120vh]">
          <thead>
            <tr className="w-full text-gray-600 text-sm leading-normal">
              <th colSpan="9" className="py-3 px-4 text-left">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold">Rides</h2>
                  <div className="flex items-center">
                    <button className="text-yellow-600 mr-4">
                      View Growth & Retention Rate
                    </button>
                  </div>
                  <div className="flex items-center gap-5">
                    <select
                      onChange={(e) => setOrder(e.target.value.toLowerCase())}
                      className="bg-[#F3F3F3] outline-none rounded-lg p-2 text-sm text-[#B1B1B1] font-normal w-[120px] h-10"
                    >
                      <option>Recent</option>
                      <option>Older</option>
                    </select>
                    {/* <div>
                      <CiSearch className="w-7 h-7 text-[#B1B1B1]" />

                    </div> */}
                    <SearchPopover query={query} setQuery={setQuery} />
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
              <th className="py-3 px-4 text-left whitespace-nowrap">Action</th>
            </tr>
          </thead>
          {isLoading && (
            <tbody>
              <LoadingTableRows column={9} width={15}/>
            </tbody>
          )}
          {!isLoading && (
            <tbody className="text-gray-600 text-[10.26px] font-light relative">
              {currentItems.length > 0 ? (
                currentItems.map((ride, index) => (
                  <>
                    <tr
                      key={ride.ride_id}
                      className="border-b border-gray-200 hover:bg-gray-100 h-[60px]"
                    >
                      <td className="py-2 px-4 text-left w-[3%]">
                        {ride.ride_id}
                      </td>
                      <td className="py-2 px-4 text-left w-[20%]">
                        {ride.date}
                      </td>
                      <td className="py-2 px-4 text-left w-[20%]">
                        {ride.pick_up}
                      </td>
                      <td className="py-2 px-4 text-left w-[20%]">
                        <div>{ride.drop_off}</div>
                      </td>
                      <td className="py-2 px-4 text-left w-[20%]">
                        {ride.ride_type}
                      </td>
                      <td className="py-2 px-4 text-left w-[20%]">
                        {ride.payment}
                      </td>
                      <td className="py-2 px-4 text-left w-[10%]">
                        {ride.vehicle_type}
                      </td>
                      <td
                        className={`py-2 px-4 text-left ${
                          ride.ride_status === "Completed"
                            ? "text-green-500" 
                            : ride.ride_status === "On Transit" ? "text-yellow-500" : "text-red-500"
                        } w-[5%]`}
                      >
                        {ride.ride_status}
                      </td>
                      <td className="py-2 px-4 text-left w-[3%] text-red font-bold text-xl">...</td>
                    </tr>
                  </>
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
          )}

          <tfoot>
            <tr>
              <td colSpan="9">
                <div className="w-full flex justify-between items-center bg-white py-3 px-4">
                  <ScrollMenu
                    onNext={handleNext}
                    onPrevious={handlePrevious}
                    canGoNext={currentPage < totalPages}
                    canGoPrevious={currentPage > 1}
                  />
                  <div className="text-right text-[11.11px]">
                    {data && data.rides_list.total_rides} results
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

export default TotalRides;
