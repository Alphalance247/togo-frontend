import React from "react";
import { Skeleton } from "@mui/material";

const StatCard = ({ label, value, valueClass, isLoading }) => (
  <div className="bg-white rounded-[10px] p-4 font-poppins w-[150px] flex-shrink-0">
    <p className="text-[10px] text-[#B1B1B1]">{label}</p>
    {isLoading ? (
      <Skeleton variant="text" width={60} height={28} className="mt-1" />
    ) : (
      <p className={`text-2xl font-semibold mt-1 ${valueClass}`}>
        {value ?? "—"}
      </p>
    )}
  </div>
);

const UserStatsCards = ({ summary, isLoading }) => {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <StatCard
        label="Active Users"
        value={summary?.active_users}
        valueClass="text-[#28A72E]"
        isLoading={isLoading}
      />
      <StatCard
        label="Total Users"
        value={summary?.total_users}
        valueClass="text-[#343434]"
        isLoading={isLoading}
      />
    </div>
  );
};

export default UserStatsCards;
