import { Layout } from "./components";

// ==========================================================================
// TOUR BY TOGO - COMING SOON
// --------------------------------------------------------------------------
// The `/tour/lists/` endpoint is not available yet, so this page renders a
// "Coming soon" placeholder instead of fetching data.
//
// The original implementation is preserved below (fully commented out) and
// can be restored once the backend endpoint is live - just un-comment it.
// ==========================================================================

const TourByTogo = () => {
  return (
    <Layout
      pageTitle="Tour By Togo"
      pageSubtitle="Set Up Automated and Scheduled Notifications"
    >
      <div className="flex min-h-[70vh] items-center justify-center rounded-[11px] bg-white">
        <div className="text-center">
          <p className="text-2xl font-semibold text-gray-700">Coming soon 🚀</p>
          <p className="mt-2 text-sm text-gray-500">
            Tour analytics is not available yet. Please check back shortly.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default TourByTogo;

// ==========================================================================
// ORIGINAL TOUR BY TOGO IMPLEMENTATION - PRESERVED FOR LATER USE
// --------------------------------------------------------------------------
// Fetching from `/tour/lists/` is disabled until the endpoint is available.
// ==========================================================================

// import { Layout } from "./components";
// import { useSelector } from "react-redux";
// // import { usePagination } from "@/hooks/useQueryPagination";
// import { getToursList } from "@/services/admin";
// import { useState } from "react";
// import { useQuery } from "@tanstack/react-query";
// import EmptyTableRows from "./components/EmptyTableRows";
// import LoadingTableRows from "./components/LoadingTableRows";
// import SearchPopover from "./components/SearchPopover";
// import moment from "moment";
// import { formatNaira } from "@/lib/money-formatter";
// const TourByTogo = () => {
//     const { token } = useSelector((state) => state.user);
//     const [order, setOrder] = useState("recent");
//     const [query, setQuery] = useState("");
//     // const {} = usePagination(["tours", token, order, query], (queryParams) => {
//     //     const { page, pageSize } = queryParams;
//     //     return getToursList(token, order, query, page, pageSize);
//     // }
//     // , {
//     //     initialPageSize: 10,
//     //     // queryOptions: {
//     //     //     keepPreviousData: true,
//     //     //     staleTime: 5 * 60 * 1000,
//     //     // },
//     // });
//     const {
//         data: tours,
//         isLoading,
//         isError,
//         error,

//         // setPageSize,
//     } = useQuery({
//         queryKey: ["tours", token, order, query],
//         queryFn: () => getToursList(token, order, query),
//         // queryOptions: {
//         //     keepPreviousData: true,
//         //     staleTime: 5 * 60 * 1000,
//         // },
//     })

//     return (
//         <Layout
//             pageTitle="Tour By Togo"
//             pageSubtitle="Set Up Automated and Scheduled Notifications"
//         >
//            <div>
//             <table className="min-w-full font-poppins bg-white rounded-[11px] h-[120vh]">
//         <thead>
//           <tr className="w-full text-gray-600 text-sm leading-normal">
//             <th colSpan="8" className="py-3 px-4 text-left">
//               <div className="flex justify-between items-center">
//                 <h2 className="text-lg font-semibold">
//                   Tour By Togo
//                   <span className="text-green-500 text-[10px] ml-2 ">
//                     {/* {pagination?.total} */}
//                   </span>
//                 </h2>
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
//                   {/* <div>
//                       <CiSearch className="w-7 h-7 text-[#B1B1B1]" />

//                     </div> */}
//                   <SearchPopover query={query} setQuery={setQuery} />
//                   {/* <div className="relative">
//                                      <FilterPopover 
//                                        filters={filters} 
//                                        onFilterChange={handleFilterChange} 
//                                      />
//                                    </div> */}
//                 </div>
//               </div>
//             </th>
//           </tr>
//           <tr className="w-full text-gray-300 uppercase text-[8.11px] leading-normal">
//             <th className="py-3 px-4 text-left whitespace-nowrap">Tour ID</th>
//             <th className="py-3 px-4 text-left whitespace-nowrap">Full Name</th>
//             <th className="py-3 px-4 text-left whitespace-nowrap">Email</th>
//             <th className="py-3 px-4 text-left whitespace-nowrap">Tourist</th>
//             <th className="py-3 px-4 text-left whitespace-nowrap">Created At</th>

//             <th className="py-3 px-4 text-left whitespace-nowrap">
//               Total Amount
//             </th>
//             <th className="py-3 px-4 text-left whitespace-nowrap">
//             Payment Status
//             </th>
//             <th className="py-3 px-4 text-left whitespace-nowrap">
//               Payment Method
//             </th>

//           </tr>
//         </thead>
//         {isLoading && (
//           <tbody>
//             <LoadingTableRows />
//           </tbody>
//         )}
//         {!isLoading&&(
//             <tbody>
//               {tours&&tours.length>0?(tours?.map((tour) => (
//                 <tr key={tour.id} className="text-gray-600 text-sm leading-normal">
//                   <td className="py-3 px-4 text-left whitespace-nowrap">
//                     {tour?.id}
//                   </td>
//                   <td className="py-3 px-4 text-left whitespace-nowrap">
//                     {tour?.full_name}
//                   </td>
//                   <td className="py-3 px-4 text-left whitespace-nowrap">
//                     {tour.email}
//                   </td>
//                   <td className="py-3 px-4 text-left whitespace-nowrap">
//                     {tour.tour}
//                   </td>
//                   <td className="py-3 px-4 text-left whitespace-nowrap">
//                     {moment(tour.created_at).format("DD/MM/YYYY")}
//                   </td>
//                   <td className="py-3 px-4 text-left whitespace-nowrap">
//                     {formatNaira(tour.total_price)}
//                   </td>
//                   <td className="py-3 px-4 text-left whitespace-nowrap">
//                     {tour.payment_status}
//                   </td>
//                   <td className="py-3 px-4 text-left whitespace-nowrap">
//                     {tour.payment_method}
//                   </td>
//                 </tr>))
//               ) : (
//                <div className="absolute top-0 bottom-0 right-0 left-0 flex items-center justify-center text-gray-500">
//                 <p className="text-[20px] text-center w-full font-normal">
//                   No data available
//                 </p>
//               </div>
//               )}
//               {/*  {pagination && pagination.total > 0 && (
//                             <EmptyTableRows
//                               totalItems={data?.drivers.length || 0}
//                               showType={showType}
//                             />
//                           )} */}
//             </tbody>
//         )}
//         </table>
//            </div>
//         </Layout>
//     )
// }
//  export default TourByTogo;
