import { getPassengerActivities } from '@/services/admin';
import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { FileText, User } from "lucide-react";

const activities = [
  {
    type: "completed",
    time: "Today, 05:12 PM",
    description: "Babatunde completed a ride to Magodo Phase 2",
  },
  {
    type: "accepted",
    time: "Today, 05:12 PM",
    description: "Babatunde accepted a ride from Sophia to Magodo Phase 2",
  },
  {
    type: "document",
    time: "Today, 05:12 AM",
    description:
      'Babatunde uploaded 2 documents - "RENEWED DRIVER\'S LICENSE" and "DRIVER\'S...',
  },
  {
    type: "completed",
    time: "Today, 05:12 PM",
    description: "Babatunde completed a ride to Magodo Phase 2",
  },
  {
    type: "accepted",
    time: "Today, 05:12 PM",
    description: "Babatunde accepted a ride from Sophia to Magodo Phase 2",
  },
  {
    type: "document",
    time: "Today, 05:12 AM",
    description:
      'Babatunde uploaded 2 documents - "RENEWED DRIVER\'S LICENSE" and "DRIVER\'S...',
  },
];

export const PassengerActivities = ({ }) => { 
    const { token } = useSelector((state) => state.user);
    const { userId } = useParams();
    const { data, isLoading, error } = useQuery({
        queryKey: ["passengerActivities", userId],
        queryFn: () => getPassengerActivities(token, userId),
        onError: (error) => {
            console.error("Error fetching passenger activities:", error);
        },
    });
     return (
        <div className="py-3 px-4 bg-white rounded-[10px] w-full">
          <h3 className="text-[#0D0D0D]">Recent Activity </h3>
          <div className="ml-2 mt-4 space-y-2">
            {activities.map((activity, index) => (
              <div key={index} className="relative flex">
                {/* Timeline connector */}
                {index !== activities.length - 1 && (
                  <div className="absolute -ml-1 w-0 h-[calc(100%+16px)] border-l-2 border-dashed border-gray-200" />
                )}
    
                {/* Activity item */}
                <div className="relative flex items-start gap-3">
                  {/* Icon */}
                  <div className="absolute left-[-12px] z-10 rounded-full bg-white">
                    {activity.type === "document" ? (
                      <FileText className="w-4 h-4 text-gray-500" />
                    ) : (
                      <User className="w-4 h-4 text-gray-500" />
                    )}
                  </div>
    
                  {/* Content */}
                  <div className="ml-2">
                    <p className="text-[9.26px] text-[#B1B1B1] mb-0.5">
                      {activity.type === "completed" && "Completed Ride"}
                      {activity.type === "accepted" && "Accepted Ride"}
                      {activity.type === "document" && "Document Upload"}
                    </p>
                    <p className="text-[6.43px] text-[#343434] mb-1">
                      {activity.time}
                    </p>
                    <p className="text-[10.33px] text-[#343434]">
                      {activity.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
}