import React from "react";

const EventAttendees = () => {
  const rideBookingContent = [
    {
      heading: "Customised Ride - Booking",
      subhead:
        " Schedule your trip effortlessly, choose your pick-up and destination point, select your bus stop, for a personalized and stress-free ride.",
    },
    {
      heading: "Transparent Stop-Based Pricing",
      subhead:
        " Pay only for the distance you travel. With our bus stop-based fare system, no unpredictable geo-location and time-based charges.",
    },
    {
      heading: "Reduced Wait Times",
      subhead:
        "Skip the queues and long waits at bus stops or parks. To-Go ensures quick and efficient ride allocation for all attendees.",
    },
    {
      heading: "Safe and Timely Travel",
      subhead:
        "Get to your destination securely and on time. All riders and passengers are vetted for a safe, reliable experience.",
    },
  ];
  return (
    <div className="pt-10 pb-20">
      <h1 className="mb-8 text-[18.5px] leading-6 font-semibold text-center sm:text-3xl md:mb-16 md:w-[94%] md:mx-auto md:text-5xl">
        How To Go Simplifies Transportation for Event Attendees
      </h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {rideBookingContent.map((item, i) => {
          return (
            <div className="flex flex-col items-center text-center" key={i}>
              <div className="flex items-center justify-center w-10 h-10 mb-4 text-xs text-gray-800 bg-gray-300 border-8 border-gray-200 rounded-full">
                {i + 1}
              </div>
              <h2 className="text-lg mb-1  font-medium sm:text-2xl">
                {item?.heading}
              </h2>
              <p className="text-gray-700">{item?.subhead}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EventAttendees;
