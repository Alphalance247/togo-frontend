import React, { useState } from "react";
import Funnel from "../../../../assets/Funnel.png";
import { CiSearch } from "react-icons/ci";
import { useQuery } from "@tanstack/react-query";
import { Layout, ScrollMenu } from "./components";
import { useSelector } from "react-redux";
import { getUserAnalyticsData } from "@/services/admin";
import { Skeleton } from "@mui/material";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import calendar from "dayjs/plugin/calendar";
import { SearchPopover } from "./components";

function UserAnalyticsTable() {
  const { token } = useSelector((state) => state.user);
  const [order, setOrder] = useState("recent");
  const [query, setQuery] = useState("");

  const { data, isLoading, error } = useQuery({
    queryKey: ["userAnalyticsData", order, query],
    queryFn: () => getUserAnalyticsData(token, order, query),
  });

  let users = [];

  if (data) {
    users = data.results;
  }

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Calculate pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentUsers = users.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(users.length / itemsPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  dayjs.extend(relativeTime);
  dayjs.extend(calendar);

  const formatLastLogin = (timestamp) => {
    if (!timestamp) return "Null";

    const loginDate = dayjs(timestamp);
    const now = dayjs();

    // Check if same day
    if (loginDate.isSame(now, "day")) {
      return `Today at ${loginDate.format("h:mm A")}`;
    }

    // Check if yesterday
    if (loginDate.isSame(now.subtract(1, "day"), "day")) {
      return `Yesterday at ${loginDate.format("h:mm A")}`;
    }

    // Check if same week
    if (loginDate.isSame(now, "week")) {
      return `${loginDate.format("dddd")} at ${loginDate.format("h:mm A")}`;
    }

    // Default format for older dates
    return `${loginDate.format("YYYY-MM-DD")} at ${loginDate.format("h:mm A")}`;
  };

  return (
    <div className="w-full poppins ">
      <Layout
        pageTitle="User Analytics"
        pageSubtitle="Comprehensive Insights into User Behaviour"
      >
        <table className="min-w-full bg-white rounded-[11px] h-[120vh]">
          <thead>
            <tr className="w-full text-gray-600 text-sm leading-normal">
              <th colSpan="8" className="py-3 px-4 text-left">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold">List of Users</h2>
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
              <th className="py-3 px-4 text-left whitespace-nowrap">Name</th>
              <th className="py-3 px-4 text-left whitespace-nowrap">Contact</th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Location
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Reg Date
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Last Login
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Total Sessions
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                Total Bookings
              </th>
              <th className="py-3 px-4 text-left whitespace-nowrap">
                User Status
              </th>
            </tr>
          </thead>
          {isLoading && (
            <tbody>
              {[...Array(12)].map((_, index) => (
                <tr key={index} className="border-b border-gray-200">
                  <td colSpan="8" className="py-2 px-4">
                    <div className="flex items-center justify-between gap-4">
                      <Skeleton variant="text" width="10%" height={40} />{" "}
                      <Skeleton variant="text" width="10%" height={40} />{" "}
                      <Skeleton variant="text" width="10%" height={40} />{" "}
                      <Skeleton variant="text" width="10%" height={40} />{" "}
                      <Skeleton variant="text" width="10%" height={40} />{" "}
                      <Skeleton variant="text" width="10%" height={40} />{" "}
                      <Skeleton variant="text" width="10%" height={40} />{" "}
                      <Skeleton variant="text" width="10%" height={40} />{" "}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          )}
          {!isLoading && (
            <tbody className="text-gray-600 text-[10.26px] font-light relative">
              {currentUsers.length > 0 ? (
                currentUsers.map((user, index) => (
                  <>
                    <tr
                      key={index}
                      className="border-b border-gray-200 hover:bg-gray-100 h-[60px]"
                    >
                      <td className="py-2 px-4 text-left w-[30%]">
                        {user.name}
                      </td>
                      <td className="py-2 px-4 text-left w-[20%]">
                        <div>
                          {user.contact.split(",")[0]} {/* contact */}
                        </div>
                        <div className="">
                          {user.contact.split(",").slice(1).join(" ")}
                          {/* Phone number */}
                        </div>
                      </td>
                      <td className="py-2 px-4 text-left w-[20%]">
                        {user.location}
                      </td>
                      <td className="py-2 px-4 text-left w-[4%]">
                        <div>{user.reg_date}</div>
                      </td>
                      <td className="py-2 px-4 text-left w-[25%]">
                        {formatLastLogin(user.last_login)}
                      </td>
                      <td className="py-2 px-4 text-left w-[3%]">
                        {user.total_sessions}
                      </td>
                      <td className="py-2 px-4 text-left w-[3%]">
                        {user.total_bookings}
                      </td>
                      <td
                        className={`py-2 px-4 text-left ${
                          user.online_status === "Active"
                            ? "text-green-500"
                            : "text-red-500"
                        } w-[5%]`}
                      >
                        {user.online_status}
                      </td>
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
              {/* Empty placeholder rows */}
              {currentUsers.length > 0 && [...Array(12 - currentUsers.length)].map((_, index) => (
                <tr
                  key={`empty-${index}`}
                  className="border-b border-gray-200 h-[60px]" // Same height as data rows
                >
                  <td className="py-2 px-4 w-[30%]">&nbsp;</td>
                  <td className="py-2 px-4 w-[20%]">&nbsp;</td>
                </tr>
              ))}
            </tbody>
          )}

          <tfoot>
            <tr>
              <td colSpan="8">
                <div className="w-full flex justify-between items-center bg-white py-3 px-4">
                  <ScrollMenu
                    onNext={handleNext}
                    onPrevious={handlePrevious}
                    canGoNext={currentPage < totalPages}
                    canGoPrevious={currentPage > 1}
                  />
                  <div className="text-right text-[11.11px]">
                    {data && data.count} results
                  </div>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </Layout>
    </div>
  );
}

export default UserAnalyticsTable;
