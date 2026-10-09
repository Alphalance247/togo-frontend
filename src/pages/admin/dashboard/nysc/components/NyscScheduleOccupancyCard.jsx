import React from "react";
import { Skeleton } from "@mui/material";
import NyscDepartureRow from "./NyscDepartureRow";

/** Seat occupancy of the next scheduled departures (all routes). */
const NyscScheduleOccupancyCard = ({ departures = [], isLoading }) => (
  <div className="bg-white rounded-[10px] p-4 font-poppins w-full h-full flex flex-col">
    <div className="flex flex-wrap justify-between items-center gap-2">
      <p>Upcoming Departures & Occupancy</p>
      <span className="text-[10px] text-[#B1B1B1]">
        {departures.length} departure(s)
      </span>
    </div>

    {isLoading ? (
      <div className="mt-4 flex flex-col gap-4">
        {[...Array(4)].map((_, index) => (
          <Skeleton key={index} variant="rounded" height={44} />
        ))}
      </div>
    ) : departures.length === 0 ? (
      <div className="flex-1 flex items-center justify-center text-gray-500 py-12">
        <p>No upcoming departures</p>
      </div>
    ) : (
      <ul className="mt-4">
        {departures.map((departure) => (
          <NyscDepartureRow key={departure.id} departure={departure} />
        ))}
      </ul>
    )}
  </div>
);

export default NyscScheduleOccupancyCard;
