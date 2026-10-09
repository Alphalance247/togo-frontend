import React from "react";
import { Skeleton } from "@mui/material";
import { formatMoney, formatPercent } from "../utils";

const StatCard = ({ label, value, hint, valueClass = "text-[#343434]", isLoading }) => (
  <div className="bg-white rounded-[10px] p-4 font-poppins min-w-[160px] flex-1">
    <p className="text-[10px] text-[#B1B1B1]">{label}</p>
    {isLoading ? (
      <Skeleton variant="text" width={70} height={28} className="mt-1" />
    ) : (
      <p className={`text-2xl font-semibold mt-1 ${valueClass}`}>{value}</p>
    )}
    {hint ? <p className="text-[10px] text-[#B1B1B1] mt-1">{hint}</p> : null}
  </div>
);

/**
 * Headline NYSC numbers. `summary` is the backend `summary` object shared by
 * the analytics and bookings endpoints.
 */
const NyscStatCards = ({ summary, isLoading }) => (
  <div className="flex flex-wrap items-stretch gap-3">
    <StatCard
      label="Total Bookings"
      value={summary?.total_bookings}
      hint={`${summary?.unique_passengers ?? 0} unique passengers`}
      isLoading={isLoading}
    />
    <StatCard
      label="Confirmed"
      value={summary?.confirmed_bookings}
      hint={`${summary?.pending_bookings ?? 0} awaiting payment`}
      valueClass="text-[#28A72E]"
      isLoading={isLoading}
    />
    <StatCard
      label="Seats Booked"
      value={summary?.seats_booked}
      hint={`${summary?.seats_confirmed ?? 0} paid seats`}
      isLoading={isLoading}
    />
    <StatCard
      label="Fleet Occupancy"
      value={formatPercent(summary?.occupancy_pct)}
      hint={`${summary?.total_seats_taken ?? 0}/${summary?.total_seats_capacity ?? 0} seats`}
      valueClass="text-[#695E0F]"
      isLoading={isLoading}
    />
    <StatCard
      label="Collected Revenue"
      value={formatMoney(summary?.collected_revenue)}
      hint={`Paystack settled: ${formatMoney(summary?.paystack_settled)}`}
      valueClass="text-[#28A72E]"
      isLoading={isLoading}
    />
    <StatCard
      label="Pending Revenue"
      value={formatMoney(summary?.pending_revenue)}
      hint={`Conversion: ${formatPercent(summary?.conversion_pct)}`}
      valueClass="text-[#B98900]"
      isLoading={isLoading}
    />
    <StatCard
      label="Upcoming Departures"
      value={summary?.upcoming_schedules}
      hint={`${summary?.total_schedules ?? 0} schedules total`}
      isLoading={isLoading}
    />
    <StatCard
      label="Active Routes"
      value={summary?.active_routes}
      hint={`${summary?.total_routes ?? 0} routes created`}
      isLoading={isLoading}
    />
  </div>
);

export default NyscStatCards;
