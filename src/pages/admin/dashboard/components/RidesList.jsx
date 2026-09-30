import { useSelector } from "react-redux";
import { usePagination } from "@/hooks/useQueryPagination";
import { getTotalRides } from "@/services/admin";
import { useState,useEffect } from "react";
import LoadingTableRows from "./LoadingTableRows";
import EmptyTableRows from "./EmptyTableRows";
import { Pagination } from "./Pagination";
import SearchPopover from "./SearchPopover";
import Funnel from "@assets/Funnel.png";
import FilterPopover from "./FilterPopover";

import moment from "moment";
const RideList = () => {
  const { token } = useSelector((state) => state.user);
  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("recent");
  const [filters, setFilters] = useState([
    {
      id: "payment_method",
      label: "Payment Method",
      type: "select",
      options: [
      
        {
          value: "cash",
          label: "Cash",
        },
        {
          value: "card",
          label: "Card",
        },
      ],
      selected: "",
      placeholder: "Select Payment Method",
    },
    {
      id: "ride_status",
      label: "Ride Status",
      type: "select",
      options: [
       
        {
          value: "completed",
          label: "Completed",
        },
        {
          value: "accepted",
          label: "Accepted",
        },
        {
          value: "pending",
          label: "Pending",
        },
        {
          value: "on transit",
          label: "On Transit",
        },
        {
          value: "pick up",
          label: "Pick Up",
        },
        {
          value: "declined",
          label: "Declined",
        },
      ],
      selected: "",
      placeholder: "Select Ride Status",
    },
    {
      id: "vehicle_type",
      label: "Vehicle Type",
      type: "select",
      options: [
        
        {
          value: "car",
          label: "Car",
        },
        {
          value: "bike",
          label: "Bike",
        },
        {
          value: "bus",
          label: "Bus",
        },{
          value: "tricycle",
          label: "Tricycle",
        },
        {
          value: "boat",
          label: "Boat and Ferries",
        },
        {
          value: "bicycle",
          label: "Bicycle",
        },
        {
          value: "train",
          label: "Train",
        }
      ],
      selected: "",
      placeholder: "Select Vehicle Type",
    },
  
  ]);
  const handleFilterChange = (updatedFilters) => {
      setFilters(updatedFilters);
      // You could process the filters here before passing to the API
    };
  
    // Build filter query params for API call
    const getFilterParams = () => {
      const params = {};
      
      filters.forEach(filter => {
        if (filter.selected) {
          // Handle date differently
          if (filter.type === 'date') {
            params[filter.id] = moment(filter.selected).format("YYYY-MM-DD");
          } else {
            params[filter.id] = filter.selected;
          }
        }
      });
      
      return params;
    };
  useEffect(() => {
    getFilterParams();
    console.log("Filters updated:", filters);
    console.log("Filter params for API:", getFilterParams());
  }, [filters]);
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
    ["rides", token, search, order,getFilterParams()],
    (queryParams) => {
      const { page, pageSize } = queryParams;
      return getTotalRides(token, search, order, page, pageSize, getFilterParams());
    },
    {
      initialPageSize: 10,
      // queryOptions: {
      //     keepPreviousData: true,
      //     staleTime: 5 * 60 * 1000,
      // },
    }
  );

  return (
    <div>
      <div className="overflow-x-auto rounded-[11px] bg-white">
      <table className="min-w-full font-poppins h-[120vh]">
        <thead>
          <tr className="w-full text-gray-600 text-sm leading-normal">
            <th colSpan="8" className="py-3 px-4 text-left">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h2 className="text-lg font-semibold">
                  Rides
                  <span className="text-green-500 text-[10px] ml-2 ">
                    {pagination?.total}
                  </span>
                </h2>
                <div className="flex items-center">
                  <button className="text-yellow-600 mr-4">
                    View Growth & Retention Rate
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-5">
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
                  <SearchPopover query={search} setQuery={setSearch} />
                  <div className="relative">
                                     <FilterPopover 
                                       filters={filters} 
                                       onFilterChange={handleFilterChange} 
                                     />
                                   </div>
                </div>
              </div>
            </th>
          </tr>
          <tr className="w-full text-gray-300 uppercase text-[8.11px] leading-normal">
            <th className="py-3 px-4 text-left whitespace-nowrap">Ride ID</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Date</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Pick-up</th>
            <th className="py-3 px-4 text-left whitespace-nowrap">Drop-off</th>
            {/* <th className="py-3 px-4 text-left whitespace-nowrap">
                Ride Type
              </th> */}
            <th className="py-3 px-4 text-left whitespace-nowrap">
              Payment Type
            </th>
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
            <LoadingTableRows />
          </tbody>
        )}
        {!isLoading && (
          <tbody className="text-gray-600 text-[10.26px] font-light relative">
            {data?.drivers.length > 0 ? (
              data.drivers.map((ride, index) => (
                <>
                  <tr
                    key={ride?.reference}
                    className="border-b border-gray-200 hover:bg-gray-100 h-[60px]"
                  >
                    <td className="py-2 px-4 text-left w-[3%]">
                      {ride?.reference}
                    </td>
                    <td className="py-2 px-4 text-left w-[20%]">
                      {/* {ride?.order_datetime} */}
                      {/* {moment(ride?.order_datetime).format("YYYY-MM-DD HH:mm:ss")} */}
                      {/* I want a format 24 Jan, 2025 at 12:00pm */}
                      {moment(ride?.order_datetime).format(
                        "DD MMM, YYYY [at] hh:mma"
                      )}
                    </td>
                    <td className="py-2 px-4 text-left w-[20%]">
                      {ride?.route_from}
                    </td>
                    <td className="py-2 px-4 text-left w-[20%]">
                      <div>{ride?.route_to}</div>
                    </td>
                    {/* <td className="py-2 px-4 text-left w-[20%]">
                        Ride type
                      {ride?.ride_type}
                      </td> */}
                    <td className="py-2 px-4 text-left w-[20%]">
                      {ride.payment_type}
                    </td>
                    <td className="py-2 px-4 text-left w-[10%]">
                      {ride?.vehicle?.type}
                    </td>
                    <td
                      className={`py-2 px-4 text-left ${
                        ride?.rider_order_status === "Completed"
                          ? "text-green-500"
                          : ride?.rider_order_status === "Accepted"
                          ? "text-blue-500"
                          : ride?.rider_order_status === "Pending"
                          ? "text-orange-500"
                          : ride?.rider_order_status === "On Transit"
                          ? "text-yellow-500"
                          : ride?.rider_order_status === "Pick Up"
                          ? "text-blue-500"
                          : ride?.rider_order_status === "Declined"
                          ? "text-red-500"
                          : "text-gray-500"
                      } w-[5%]`}
                    >
                      {ride?.rider_order_status}
                    </td>
                    <td className="py-2 px-4 text-left w-[3%] text-red font-bold text-xl">
                      ...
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
            {pagination && pagination.total > 0 && (
              <EmptyTableRows
                totalItems={data?.drivers.length || 0}
                showType={showType}
              />
            )}
          </tbody>
        )}

        <tfoot>
          <tr>
            <td colSpan="9">
              {pagination && pagination?.total > 0 && (
                <Pagination
                  total={pagination?.total}
                  pageSize={pagination?.pageSize}
                  currentPage={pagination?.currentPage}
                  per_page={data?.drivers?.length}
                  totalPages={pagination?.totalPages}
                  onPageChange={goToPage}
                  onPageSizeChange={changePageSize}
                  showType={showType}
                  handleShowType={handleShowType}
                  goToPage={goToPage}
                />
              )}
            </td>
          </tr>
        </tfoot>
      </table>
      </div>
    </div>
  );
};
export default RideList;
