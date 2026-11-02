import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { getListOfDrivers } from "@/services/admin";
import { addDriverToPartner, removeDriverFromPartner, getPartnerDrivers } from "@/services/partner";
import { useSelector } from "react-redux";
import { useQueryClient } from "@tanstack/react-query";
import LoadingTableRows from "./LoadingTableRows";
import EmptyTableRows from "./EmptyTableRows";
import { formatLastLogin } from "@/utils";
import SearchPopover from "./SearchPopover";
import { usePagination } from "@/hooks/useQueryPagination";
import { Pagination } from "./Pagination";
import { Trash2, UserPlus } from "lucide-react";
import { newNotification } from "@/reducers/notificationReducer";
import { useDispatch } from "react-redux";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

const ListOfDrivers = ({ isPartnerView = false }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const qc = useQueryClient();
  const { token, user } = useSelector((state) => state.user);
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState("");
  const [type, setType] = useState("drivers");
  const [pendingRemove, setPendingRemove] = useState(null);
  const [removing, setRemoving] = useState(false);
 
  const {
    data,
    pagination,
    isLoading,
    nextPage,
    previousPage,
    goToPage,
    showType,
    handleShowType,
  } = usePagination(
    ["drivers", token, order, query, type, isPartnerView],
    async (queryParams) => {
      const { page, pageSize } = queryParams;
      if (isPartnerView) {
        return getPartnerDrivers(token, order, query, page, pageSize);
      }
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


  const handleRemoveDriver = async () => {
    if (!pendingRemove) return;
    setRemoving(true);
    try {
      await removeDriverFromPartner(token, pendingRemove.id);
      dispatch(
        newNotification({
          message: `Driver ${pendingRemove.first_name} ${pendingRemove.last_name} removed successfully`,
          type: "success",
        }),
      );
      qc.invalidateQueries({ queryKey: ["drivers"] });
      setPendingRemove(null);
    } catch (err) {
      dispatch(
        newNotification({
          message: err.message || "Failed to remove driver",
          type: "error",
        }),
      );
    } finally {
      setRemoving(false);
    }
  };

  
  
  return (
    <div>
      <div className="overflow-x-auto rounded-[11px] bg-white">
      <table className="min-w-full">
        <thead>
          <tr className="w-full text-gray-600 text-sm leading-normal">
            <th colSpan={isPartnerView ? 9 : 8} className="py-3 px-4 text-left">
              <div className="flex flex-wrap justify-between items-center gap-2">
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
            {isPartnerView && (
              <th className="py-3 px-4 text-left whitespace-nowrap">Actions</th>
            )}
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
                     {driver.state || "Null"}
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
                  {isPartnerView && (
                    <td className="py-2 px-4 text-left w-[3%]">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setPendingRemove(driver);
                        }}
                        className="text-red-500 hover:text-red-700 p-1"
                        title="Remove driver"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  )}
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
            <td colSpan={isPartnerView ? 9 : 8}>
              {pagination&&pagination.total>0 && (
                <Pagination
                  showType={showType}
                  handleShowType={handleShowType}
                  total={pagination?.total}
                  per_page={data?.drivers?.length}
                  totalPages={pagination?.totalPages}
                  goToPage={goToPage}
                  nextPage={nextPage}
                  previousPage={previousPage}
                hasNextPage={pagination?.hasNextPage}
                hasPreviousPage={pagination?.hasPreviousPage}
                currentPage={pagination?.currentPage}
              />)}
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

      {/* Remove Driver Confirmation Dialog */}
      <Dialog
        open={Boolean(pendingRemove)}
        onOpenChange={(open) => !open && setPendingRemove(null)}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Remove Driver</DialogTitle>
            <DialogDescription>
              Are you sure you want to remove{" "}
              {pendingRemove?.first_name} {pendingRemove?.last_name} from your
              organisation?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" disabled={removing}>
                Cancel
              </Button>
            </DialogClose>
            <Button
              onClick={handleRemoveDriver}
              disabled={removing}
              className="bg-red-500 hover:bg-red-600 text-white font-medium"
            >
              {removing ? "Removing..." : "Remove"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ListOfDrivers;
