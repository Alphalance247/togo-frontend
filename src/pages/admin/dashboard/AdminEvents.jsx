import { Layout } from "./components";

// ==========================================================================
// EVENT ANALYTICS - COMING SOON
// --------------------------------------------------------------------------
// The `/event/lists/` endpoint is not available yet, so this page renders a
// "Coming soon" placeholder instead of fetching data.
//
// The original implementation is preserved below (fully commented out) and
// can be restored once the backend endpoint is live - just un-comment it.
// ==========================================================================

const AdminEvents = () => {
  return (
    <Layout
      pageTitle="Event Analytics"
      pageSubtitle="Comprehensive Insights into User Behaviour and Engagement Metrics"
    >
      <div className="flex min-h-[70vh] items-center justify-center rounded-[11px] bg-white">
        <div className="text-center">
          <p className="text-2xl font-semibold text-gray-700">Coming soon 🚀</p>
          <p className="mt-2 text-sm text-gray-500">
            Events analytics is not available yet. Please check back shortly.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default AdminEvents;

// ==========================================================================
// ORIGINAL EVENT ANALYTICS IMPLEMENTATION - PRESERVED FOR LATER USE
// --------------------------------------------------------------------------
// Fetching from `/event/lists/` is disabled until the endpoint is available.
// ==========================================================================

// import { Layout, ScrollMenu } from "./components";
// import { useState } from "react";
// import { useQuery } from "@tanstack/react-query";
// import { SearchPopover } from "./components";
// import { useSelector } from "react-redux";
// import { getEventsData } from "@/services/admin";
// import useScrollPagination from "@/hooks/usePagination";
// import LoadingTableRows from "./components/LoadingTableRows";
// import moment from "moment";
// import EmptyTableRows from "./components/EmptyTableRows";
// import { usePagination } from "@/hooks/useQueryPagination";
// import { Pagination } from "./components/Pagination";

// const AdminEvents = () => {
//   const [order, setOrder] = useState("recent");
//   const [query, setQuery] = useState("");
//   const { token } = useSelector((state) => state.user);

//   const {
//     data,
//     pagination,
//     isLoading,
//     isError,
//     error,
//     nextPage,
//     previousPage,
//     goToPage,
//     showType,
//     handleShowType,
//   } = usePagination(
//     ["eventsAnalytics", token, order, query],
//     (queryParams) => {
//       const { page, pageSize } = queryParams;
//       return getEventsData(token, order, query, page, pageSize);
//     },
//     {
//       additionalQueryParams: { order, query },
//       initialPageSize: 10,
//       queryOptions: {
//         keepPreviousData: true,
//         staleTime: 1 * 60 * 1000,
//       },
//     }
//   );

//   // const { currentItems, currentPage, totalPages, handleNext, handlePrevious } =
//   // useScrollPagination(events, data?.per_page);

//   return (
//     <Layout
//       pageTitle={"Event Analytics"}
//       pageSubtitle="Comprehensive Insights into User Behaviour and Engagement Metrics"
//     >
//       <table className="min-w-full bg-white rounded-[11px] h-[120vh]">
//         <thead>
//           <tr className="w-full text-gray-600 text-sm leading-normal">
//             <th colSpan="8" className="py-3 px-4 text-left">
//               <div className="flex justify-between items-center">
//                 {/* <div className="flex gap-4 items-end"> */}
//                 <h2 className="text-lg font-semibold">Events Organizer</h2>
//                 <div className="flex items-center">
//                   <button className="text-yellow-600 mr-4">
//                     View Growth & Retention Rate
//                   </button>
//                 </div>
//                 <div className="flex items-center gap-5">
//                   <select
//                     onChange={(e) => setOrder(e.target.value.toLowerCase())}
//                     className="bg-[#F3F3F3] outline-none rounded-lg p-2 text-sm text-[#B1B1B1] font-normal w-[120px] h-10"
//                   >
//                     <option>Recent</option>
//                     <option>Older</option>
//                   </select>

//                   <SearchPopover query={query} setQuery={setQuery} />
//                   {/* <div>
//                       <img src={Funnel} alt="" />
//                     </div> */}
//                 </div>
//                 {/* </div> */}
//               </div>
//             </th>
//           </tr>
//           <tr className="w-full text-gray-300 uppercase text-[8.11px] leading-normal">
//             <th className="py-3 px-4 text-left whitespace-nowrap">
//               Event Organizer
//             </th>
//             <th className="py-3 px-4 text-left whitespace-nowrap">Contact</th>
//             <th className="py-3 px-4 text-left whitespace-nowrap">Location</th>
//             <th className="py-3 px-4 text-left whitespace-nowrap">
//               Event Type
//             </th>
//             <th className="py-3 px-4 text-left whitespace-nowrap">
//               Start Time
//               </th>
//             <th className="py-3 px-4 text-left whitespace-nowrap">End Time</th>
//             <th className="py-3 px-4 text-left whitespace-nowrap">
//               Estimated Attendees
//             </th>
//             <th className="py-3 px-4 text-left whitespace-nowrap">
//               Date of Event
//             </th>

//             {/* <th className="py-3 px-4 text-left whitespace-nowrap">
//               Event Status
//             </th> */}
//           </tr>
//         </thead>
//         {isLoading && (
//           <tbody>
//             <LoadingTableRows />
//           </tbody>
//         )}
//         {!isLoading && (
//           <tbody>
//             {data &&
//               data?.events?.map((event) => (
//                 <tr
//                   key={event?.id}
//                   className="text-gray-600 text-sm leading-normal"
//                 >
//                   <td className="py-3 px-4 whitespace-nowrap">
//                     {event?.name_of_organiser}
//                   </td>
//                   <td className="py-3 px-4 whitespace-nowrap">
//                     {event?.phone_number}
//                   </td>
//                   <td className="py-3 px-4 whitespace-nowrap">
//                     <div
//                       className="truncate-tooltip"
//                       title={event?.event_venue_address}
//                     >
//                       {event?.event_venue_address}
//                     </div>
//                   </td>
//                   <td className="py-3 px-4 whitespace-nowrap">
//                     {event?.event_type}
//                   </td>
//                   <td className="py-3 px-4 whitespace-nowrap">
//                     {moment(event?.event_start_time).format("h:mm A")}
//                   </td>
//                   <td className="py-3 px-4 whitespace-nowrap">
//                     {moment(event?.event_end_time).format("h:mm A")}
//                   </td>
//                   <td className="py-3 px-4 whitespace-nowrap">
//                     {event?.estimated_number_of_attendees}
//                   </td>
//                   <td className="py-3 px-4 whitespace-nowrap">
//                     {moment(event?.event_date).format("DD MMM YYYY")}
//                   </td>

//                 </tr>
//               ))}
//             {pagination && pagination?.total > 0 && (
//               <EmptyTableRows
//                 totalItems={data?.events.length || 0}
//                 showType={showType}
//               />
//             )}
//           </tbody>
//         )}
//         <tfoot>
//           <tr>
//             <td colSpan="8">
//               {pagination && pagination?.total > 0 && (
//                 <Pagination
//                 showType={showType}
//                 handleShowType={handleShowType}
//                 total={pagination?.total}
//                 per_page={data?.events?.length}
//                 totalPages={pagination?.totalPages}
//                 goToPage={goToPage}
//                 nextPage={nextPage}
//                 previousPage={previousPage}
//                 hasNextPage={pagination?.hasNextPage}
//                 hasPreviousPage={pagination?.hasPreviousPage}
//                 currentPage={pagination?.currentPage}
//               />)}
//             </td>
//           </tr>
//         </tfoot>
//       </table>
//     </Layout>
//   );
// };

// export default AdminEvents;
