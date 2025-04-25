import { Layout, ScrollMenu } from "./components";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { SearchPopover } from "./components";
import { useSelector } from "react-redux";
import { getEventsData } from "@/services/admin";
import useScrollPagination from "@/hooks/usePagination";
import LoadingTableRows from "./components/LoadingTableRows";
import moment from "moment";
import EmptyTableRows from "./components/EmptyTableRows";
import { usePagination } from "@/hooks/useQueryPagination";

const AdminEvents = () => {
  const [order, setOrder] = useState("recent");
  const [query, setQuery] = useState("");
  const { token } = useSelector((state) => state.user);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  // const { data, isLoading, error } = useQuery({
  //   queryKey: ["eventsAnalytics", order, query],
  //   queryFn: () => getEventsData(token, order, query),
  // });
  // let events = [];
  // if (data) {
  //   // console.log(data?.data);
  //   events = data?.data?.events;
  // }
    const {
      data: events,
      pagination,
      isLoading,
      isError,
      error,
      nextPage,
      previousPage,
      goToPage,
      changePageSize,
    } = usePagination(
      "eventsAnalytics",
      ({ page, pageSize }) =>
        getEventsData( token, order, query, page, pageSize ),
      {
        additionalQueryParams: { order, query },
        initialPageSize: 10,
        queryOptions: {
          keepPreviousData: true, // Keep showing previous data while loading new page
          staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
        },
      }
      );
  
 
  // const { currentItems, currentPage, totalPages, handleNext, handlePrevious } =
  // useScrollPagination(events, data?.per_page);

  return (
    <Layout
      pageTitle={"Event Analytics"}
      pageSubtitle="Comprehensive Insights into User Behaviour and Engagement Metrics"
    >
      <table className="min-w-full bg-white rounded-[11px] h-[120vh]">
        <thead>
          <tr className="w-full text-gray-600 text-sm leading-normal">
            <th colSpan="8" className="py-3 px-4 text-left">
              <div className="flex justify-between items-center">
                {/* <div className="flex gap-4 items-end"> */}
                <h2 className="text-lg font-semibold">Events Organizer</h2>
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

                  <SearchPopover query={query} setQuery={setQuery} />
                  {/* <div>
                      <img src={Funnel} alt="" />
                    </div> */}
                </div>
                {/* </div> */}
              </div>
            </th>
          </tr>
          <tr className="w-full text-gray-300 uppercase text-[8.11px] leading-normal">
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Name of the Organiser
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Contact</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Location</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Name of the event
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">End Time</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Estimated Attendees
            </th>
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Date of Event
            </th>

            <th className="py-3 px-4 text-left whitespace-nowrap">
              Event Status
            </th>
          </tr>
        </thead>
        {isLoading && (
          <tbody>
            <LoadingTableRows />
          </tbody>
        )}
        {!isLoading && (
          <tbody>
            {events?.data?.events?.map((event) => (
              <tr
                key={event?.id}
                className="text-gray-600 text-sm leading-normal"
              >
                <td className="py-3 px-4 whitespace-nowrap">
                  {event?.name_of_organiser}
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  {event?.phone_number}
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  <div
                    className="truncate-tooltip"
                    title={event?.event_venue_address}
                  >
                    {event?.event_venue_address}
                  </div>
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  {moment(event?.event_start_time).format("h:mm A")}
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  {moment(event?.event_end_time).format("h:mm A")}
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  {event?.estimated_number_of_attendees}
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  {moment(event?.event_date).format("DD MMM YYYY")}
                </td>
                <td
                  className={`py-3 px-4 whitespace-nowrap
                  ${
                    event?.is_active === "active"
                      ? "text-green-500"
                      : "text-red-500"
                  }
                  `}
                >
                  {event?.is_active ? "Active" : "Inactive"}
                </td>
              </tr>
            ))}
            {events?.data?.events?.length > 0 && (
              <EmptyTableRows totalItems={events?.data?.events.length} />
            )}
          </tbody>
        )}
        <tfoot>
          <tr>
            <td colSpan="8">
              <div className="w-full flex justify-between items-center bg-white py-3 px-4">
                <ScrollMenu
                  onNext={nextPage}
                  onPrevious={previousPage}
                  currentPage={events?.pagination?.currentPage}
                  totalPages={events?.pagination?.totalPages}
                  canGoNext={events?.pagination?.hasNextPage}
                  canGoPrevious={events?.pagination?.hasPreviousPage}
                />
              </div>
              <div className="text-right text-[11.11px]">
                {events?.data && events?.pagination?.total}
              </div>
            </td>
          </tr>
        </tfoot>
      </table>
    </Layout>
  );
};
export default AdminEvents;
