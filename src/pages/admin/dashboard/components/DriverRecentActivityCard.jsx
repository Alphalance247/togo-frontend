import React from "react";

import { FileText, User } from "lucide-react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { getDriverActivities } from "@/services/admin";
import { useParams } from "react-router-dom";
import moment from 'moment';
import { ToggleLeft, Route, Car, ShoppingCart,Banknote, Send,UserCog } from "lucide-react";

const activityIcon = {
  status_change: <ToggleLeft className="w-4 h-4 text-gray-500" />,
  rider_route_update: <Route className="w-4 h-4 text-gray-500" />,
  update_vehicle_profile: <Car className="w-4 h-4 text-gray-500" />,
  order: <ShoppingCart className="w-4 h-4 text-gray-500" />,
  Bank: <Banknote className="w-4 h-4 text-gray-500" />,
  ride_request: <Send className="w-4 h-4 text-gray-500" />,
  account: <UserCog className="w-4 h-4 text-gray-500" />,
}

const DriverRecentActivityCard = () => {
  const { token } = useSelector((state) => state.user);
  const { driverId } = useParams();
  const { data, isLoading, error } = useQuery({
    queryKey: ["driverActivities", driverId],
    queryFn: () => getDriverActivities(token, driverId),
    onError: (error) => {
      console.error("Error fetching driver activities:", error);
    },
  });

  // The API returns a list; guard against null/!array so the feed can never
  // blow up the page on `data.map(...)`.
  const activities = Array.isArray(data) ? data : [];

  return (
   <div className="py-3 px-4 bg-white rounded-[10px] w-full">
            <h3 className="text-[#0D0D0D]">Recent Activity </h3>
            {isLoading && (
             <div className="animate-pulse">
               <div className="h-4 bg-gray-200 rounded mb-2" />
               <div className="h-4 bg-gray-200 rounded mb-2" />
               <div className="h-4 bg-gray-200 rounded mb-2" />
             </div>
      )}
      {error && (
           <div className="text-red-500">
            Error fetching activities: {error.message}
          </div>
         )}
             <div className="ml-2 mt-4 space-y-2">
               {!isLoading &&!error && activities.map((activity, index) => (
                 <div key={index} className="relative flex">
                   {/* Timeline connector */}
                   {index !== activities.length - 1 && (
                     <div className="absolute -ml-1 w-0 h-[calc(100%+16px)] border-l-2 border-dashed border-gray-200" />
                   )}
       
                   {/* Activity item */}
                   <div className="relative flex items-start gap-3">
                     {/* Icon */}
                     <div className="absolute left-[-12px] z-10 rounded-full bg-white">
                       {activityIcon[activity?.activity_type]}
                     </div>
       
                     {/* Content */}
                     <div className="ml-2">
                       <p className="text-[9.26px] text-[#B1B1B1] mb-0.5">
                        {activity?.activity_type === "status_change" ? "Status Change" : activity.activity_type === "rider_route_update" ? "Rider Route Update" : activity.activity_type === "update_vehicle_profile" ? "Update Vehicle Profile" : activity.activity_type === "order" ? "Order" : activity.activity_type === "Bank" ? "Bank" : activity.activity_type === "ride_request" ? "Ride Request" : activity.activity_type === "account" ? "Account" : ""}
                       </p>
                       <p className="text-[6.43px] text-[#343434] mb-1">
                         {activity?.timestamp ? moment(activity?.timestamp).format("MMMM Do YYYY, h:mm A") : activity.time}
                       </p>
                       <p className="text-[10.33px] text-[#343434]">
                         {activity?.content}
                       </p>
                     </div>
                   </div>
                 </div>
               ))}
             </div>
           </div>
  );
};

export default DriverRecentActivityCard;
