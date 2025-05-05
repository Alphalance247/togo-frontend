import React, { useState } from "react";
// import Search from "@/assets/search-normal.png";
import Funnel from "@assets/Funnel.png";
import { CiSearch } from "react-icons/ci";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getListOfDrivers } from "@/services/admin";
import { useSelector } from "react-redux";
import useScrollPagination from "@/hooks/usePagination";
import ScrollMenu from "./ScrollMenu";
import LoadingTableRows from "./LoadingTableRows";
import EmptyTableRows from "./EmptyTableRows";
import { formatLastLogin } from "@/utils";
import SearchPopover from "./SearchPopover";
import { usePagination } from "@/hooks/useQueryPagination";
import { Pagination } from "./Pagination";

const ListOfDrivers = () => {
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.user);
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState("");
  const [type, setType] = useState("drivers");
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
    ["drivers", token, order, query, type],
    (queryParams) => {
      const { page, pageSize } = queryParams;
      return getListOfDrivers(token, order, query, type, page, pageSize);
    },
    {
      initialPageSize: 10,
      // queryOptions: {
      //   keepPreviousData: true,
      //   staleTime: 5 * 60 * 1000,
      // },
    }
  );

  // const drivers = [
  //   {
  //     id: 0,
  //     name: "Sodiq Adeshile-Cole",
  //     contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
  //     location: "Lagos",
  //     regDate: { date: "12/12/2023", time: "02:30 AM" },
  //     lastLogin: "Today at 02:30 AM",
  //     totalSessions: 48,
  //     vehicleType: "Bus",
  //     status: "Active",
  //     numberOfSeats: 10,
  //   },
  //   {
  //     id: 1,
  //     name: "Amarachie Eze",
  //     contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
  //     location: "Oyo",
  //     regDate: { date: "12/12/2023", time: "02:30 AM" },
  //     lastLogin: "Today at 02:30 AM",
  //     totalSessions: 48,
  //     vehicleType: "Bus",
  //     status: "Inactive",
  //     numberOfSeats: 10,
  //   },
  //   {
  //     id: 2,
  //     name: "Sodiq Adeshile-Cole",
  //     contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
  //     location: "Lagos",
  //     regDate: { date: "12/12/2023", time: "02:30 AM" },
  //     lastLogin: "Today at 02:30 AM",
  //     totalSessions: 48,
  //     vehicleType: "Car",
  //     status: "Active",
  //     numberOfSeats: 4,
  //   },
  //   {
  //     id: 3,
  //     name: "Amarachie Eze",
  //     contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
  //     location: "Oyo",
  //     regDate: { date: "12/12/2023", time: "02:30 AM" },
  //     lastLogin: "Today at 02:30 AM",
  //     totalSessions: 48,
  //     vehicleType: "Bus",
  //     status: "Inactive",
  //     numberOfSeats: 10,
  //   },
  //   {
  //     id: 4,
  //     name: "Sodiq Adeshile-Cole",
  //     contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
  //     location: "Lagos",
  //     regDate: { date: "12/12/2023", time: "02:30 AM" },
  //     lastLogin: "Today at 02:30 AM",
  //     totalSessions: 48,
  //     vehicleType: "Car",
  //     status: "Active",
  //     numberOfSeats: 4,
  //   },
  //   {
  //     id: 5,
  //     name: "Amarachie Eze",
  //     contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
  //     location: "Oyo",
  //     regDate: { date: "12/12/2023", time: "02:30 AM" },
  //     lastLogin: "Today at 02:30 AM",
  //     totalSessions: 48,
  //     vehicleType: "Bus",
  //     status: "Inactive",
  //     numberOfSeats: 10,
  //   },
  //   {
  //     id: 6,
  //     name: "Sodiq Adeshile-Cole",
  //     contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
  //     location: "Lagos",
  //     regDate: { date: "12/12/2023", time: "02:30 AM" },
  //     lastLogin: "Today at 02:30 AM",
  //     totalSessions: 48,
  //     vehicleType: "Car",
  //     status: "Active",
  //     numberOfSeats: 4,
  //   },
  //   {
  //     id: 7,
  //     name: "Amarachie Eze",
  //     contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
  //     location: "Oyo",
  //     regDate: { date: "12/12/2023", time: "02:30 AM" },
  //     lastLogin: "Today at 02:30 AM",
  //     totalSessions: 48,
  //     vehicleType: "Bus",
  //     status: "Inactive",
  //     numberOfSeats: 10,
  //   },
  //   {
  //     id: 8,
  //     name: "Sodiq Adeshile-Cole",
  //     contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
  //     location: "Lagos",
  //     regDate: { date: "12/12/2023", time: "02:30 AM" },
  //     lastLogin: "Today at 02:30 AM",
  //     totalSessions: 48,
  //     vehicleType: "Car",
  //     status: "Active",
  //     numberOfSeats: 4,
  //   },
  //   {
  //     id: 9,
  //     name: "Amarachie Eze",
  //     contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
  //     location: "Oyo",
  //     regDate: { date: "12/12/2023", time: "02:30 AM" },
  //     lastLogin: "Today at 02:30 AM",
  //     totalSessions: 48,
  //     vehicleType: "Bus",
  //     status: "Inactive",
  //     numberOfSeats: 10,
  //   },
  //   {
  //     id: 10,
  //     name: "Sodiq Adeshile-Cole",
  //     contact: { email: "sodiqades@gmail.com", phone: "+23423456789" },
  //     location: "Lagos",
  //     regDate: { date: "12/12/2023", time: "02:30 AM" },
  //     lastLogin: "Today at 02:30 AM",
  //     totalSessions: 48,
  //     vehicleType: "Car",
  //     status: "Active",
  //     numberOfSeats: 4,
  //   },
  //   {
  //     id: 11,
  //     name: "Amarachie Eze",
  //     contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
  //     location: "Oyo",
  //     regDate: { date: "12/12/2023", time: "02:30 AM" },
  //     lastLogin: "Today at 02:30 AM",
  //     totalSessions: 48,
  //     vehicleType: "Bus",
  //     status: "Inactive",
  //     numberOfSeats: 10,
  //   },
  //   {
  //     id: 12,
  //     name: "Amarachie Eze",
  //     contact: { email: "amarchieeze@gmail.com", phone: "+23498765432" },
  //     location: "Oyo",
  //     regDate: { date: "12/12/2023", time: "02:30 AM" },
  //     lastLogin: "Today at 02:30 AM",
  //     totalSessions: 48,
  //     vehicleType: "Bus",
  //     status: "Inactive",
  //     numberOfSeats: 10,
  //   },
  // ];

  return (
    <div>
      <table className="min-w-full bg-white rounded-[11px] ">
        <thead>
          <tr className="w-full text-gray-600 text-sm leading-normal">
            <th colSpan="8" className="py-3 px-4 text-left">
              <div className="flex justify-between items-center">
                <div className="flex gap-4 items-end">
                  <h2 className="text-lg font-semibold">List of drivers</h2>
                  <p className="text-green-400 text-[10px]">
                    {data && data.summary?.active_drivers} active
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    onClick={() => setType("drivers")}
                    className={
                      type === "drivers"
                        ? "bg-[#FCF8DE] text-[#1D1E1D] hover:bg-[#FFF]"
                        : "bg-transparent shadow-transparent  text-[#B9B9B9] border-none outline-none hover:bg-[#FCF8DE]"
                    }
                  >
                    Profile
                  </Button>
                  <Button
                    onClick={() => setType("performance")}
                    className={
                      type === "performance"
                        ? "bg-[#FCF8DE] text-[#1D1E1D] hover:bg-[#FFF]"
                        : "bg-transparent shadow-transparent  text-[#B9B9B9] border-none outline-none hover:bg-[#FCF8DE]"
                    }
                    // className="bg-transparent shadow-transparent  text-[#B9B9B9] border-none outline-none hover:bg-[#FCF8DE]"
                  >
                    Performance
                  </Button>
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
                  {/* <div>
                    <img src={Funnel} alt="" />
                  </div> */}
                </div>
              </div>
            </th>
          </tr>
          <tr className="w-full text-gray-300 uppercase text-[8.11px] leading-normal">
            <th className="py-3 px-4 text-left whitespace-nowrap">Name</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Contact</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Location</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Reg Date</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Vehicle Type
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              No. Of Seats
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Last Login
            </th>
            {/* <th className="py-3 px-4 text-left whitespace-nowrap">
              Total Sessions
            </th> */}
            <th className="py-3 px-4 text-left whitespace-nowrap">Status</th>
          </tr>
        </thead>
        {isLoading && (
          <tbody>
            <LoadingTableRows />
          </tbody>
        )}
        {!isLoading && (
          <tbody className="text-gray-600 text-[10.26px] font-light relative">
            {data?.drivers?.length > 0 ? (
              data?.drivers?.map((driver) => (
                <tr
                  key={driver.id}
                  className="border-b border-gray-200 hover:bg-gray-100 cursor-pointer"
                  onClick={() =>
                    navigate(`/admin/driver-analytics/${driver.id}`)
                  }
                >
                  <td className="py-2 px-4 text-left w-[30%]">
                    {driver.first_name} {driver.last_name}
                  </td>
                  <td className="py-2 px-4 text-left w-[20%]">
                    <div>{driver.email}</div>
                    <div>{driver.phone_no}</div>
                  </td>
                  <td className="py-2 px-4 text-left w-[15%]">
                    {driver.lga || "Null"}, {driver.state || "Null"}
                  </td>
                  <td className="py-2 px-4 text-left w-[11%]">
                    <div>{driver.created_at.split("T")[0]}</div>
                  </td>
                  <td className="py-2 px-4 text-left w-[3%]">
                    {driver.vehicle?.type}
                  </td>
                  <td className="py-2 px-4 text-left w-[1%]">
                    {driver.vehicle?.seat_cap}
                  </td>
                  <td className="py-2 px-4 text-left w-[35%]">
                    {formatLastLogin(driver.last_login) || "Null"}
                  </td>
                  {/* <td className="py-2 px-4 text-left w-[2%]">
                    {driver.totalSessions}
                  </td> */}
                  <td
                    className={`py-2 px-4 text-left w-[3%] ${
                      driver.online_status === false
                        ? "text-red-500"
                        : "text-green-500"
                    } `}
                  >
                    {driver.online_status === false ? "Inactive" : "Active"}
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
                totalItems={data?.drivers?.length || 0}
                showType={showType}
              />
            )}
          </tbody>
        )}

        <tfoot>
          <tr>
            <td colSpan="8">
              <Pagination
                showType={showType}
                handleShowType={handleShowType}
                total={pagination?.total}
                per_page={data?.drivers?.length}
                totalPages={pagination?.totalPages}
                gotoPage={goToPage}
                nextPage={nextPage}
                previousPage={previousPage}
                hasNextPage={pagination?.hasNextPage}
                hasPreviousPage={pagination?.hasPreviousPage}
                currentPage={pagination?.currentPage}
              />
              {/*<div className="w-full flex justify-between items-center bg-white py-3 px-4">
                <ScrollMenu
                  onNext={handleNext}
                  onPrevious={handlePrevious}
                  canGoNext={currentPage < totalPages}
                  canGoPrevious={currentPage > 1}
                />
                <div className="text-right text-[11.11px]">
                  {data && data.data?.summary?.total_drivers} results
                </div>
              </div>*/}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default ListOfDrivers;
