import React, { useState } from "react";
import { Layout, LoadingTableRows } from "./components";
import { useSelector } from "react-redux";
import { getUserAnalyticsData } from "@/services/admin";
import { usePagination } from "@/hooks/useQueryPagination";
import { SearchPopover } from "./components";
import { formatLastLogin } from "@/utils";
import EmptyTableRows from "./components/EmptyTableRows";
import { Pagination } from "./components/Pagination";
import { useNavigate } from "react-router-dom";
import UserStatsCards from "./components/UserStatsCards";
import NewUsersChartCard from "./components/NewUsersChartCard";
import TopPerformersCard from "./components/TopPerformersCard";

function UserAnalyticsTable() {
  const { token } = useSelector((state) => state.user);
  const [order, setOrder] = useState("recent");
  const [query, setQuery] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [timeframe, setTimeframe] = useState("Monthly");

  const navigate = useNavigate();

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
    ["userAnalytics", token, order, query, month, year, timeframe],

    (queryParams) => {
      const { page, page_size } = queryParams;

      return getUserAnalyticsData(
        token,
        order,
        query,
        page,
        page_size,
        month,
        year,
        timeframe.toLowerCase()
      );
    },
    {
      initialPageSize: 10,
    }
  );

  const users = data?.passengers || [];
  const summary = data?.summary;

  return (
    <div className="w-full poppins">
      <Layout
        pageTitle="User Analytics"
        pageSubtitle="Comprehensive Insights into User Behaviour"
      >
        {/* Stats row */}
        <UserStatsCards summary={summary} isLoading={isLoading} />

        {/* Chart + top performers: equal width, equal height, top aligned */}
        <div className="flex flex-col lg:flex-row gap-4 mt-4 mb-6 items-stretch">
          <div className="flex-1 min-w-0 flex">
            <NewUsersChartCard
              data={summary?.new_users_chart || []}
              isLoading={isLoading}
              timeframe={timeframe}
              setTimeframe={setTimeframe}
            />
          </div>
          <div className="flex-1 min-w-0 flex">
            <TopPerformersCard
              topPerformers={summary?.top_performing_users || []}
              isLoading={isLoading}
              month={month}
              year={year}
              setMonth={setMonth}
              setYear={setYear}
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-[11px] bg-white">
        <table className="min-w-full h-[120vh]">
          <thead>
            <tr className="w-full text-gray-600 text-sm leading-normal">
              <th colSpan="8" className="py-3 px-4 text-left">
                <div className="flex flex-wrap justify-between items-center gap-2">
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
              <LoadingTableRows />
            </tbody>
          )}
          {!isLoading && (
            <tbody className="text-gray-600 text-[10.26px] font-light relative">
              {data?.passengers?.length > 0 ? (
                data?.passengers?.map((user, index) => (
                  <>
                    <tr
                      key={index}
                      type="link"
                      onClick={() =>
                        navigate(`/admin/user-analytics/${user?.id}`)
                      }
                      className="border-b border-gray-200 hover:bg-gray-100 h-[60px] hover:cursor-pointer"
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
              {pagination && pagination?.total > 0 && (
                <EmptyTableRows
                  totalItems={data?.passengers?.length || 0}
                  showType={showType}
                />
              )}
            </tbody>
          )}

          <tfoot>
            <tr>
              <td colSpan="8">
                {pagination && pagination?.total > 0 && (
                  <Pagination
                    showType={showType}
                    handleShowType={handleShowType}
                    total={pagination?.total}
                    per_page={data?.passengers?.length}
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
}

export default UserAnalyticsTable;
