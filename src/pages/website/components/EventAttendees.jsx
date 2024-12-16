import React from 'react';

const EventAttendees = () => {
  return (
    <div className="pt-10 pb-20">
      <h1 className="mb-8 text-4xl font-semibold text-center md:text-5xl">
        How To Go Simplifies Transportation for Event Attendees
      </h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col items-center text-center ">
          <div className="flex items-center justify-center w-10 h-10 mb-4 text-xs text-gray-800 bg-gray-300 border-8 border-gray-200 rounded-full">1</div>
          <h2 className="mb-1 text-2xl font-medium">Customised Ride Booking</h2>
          <p className="text-gray-700">
            Schedule your trip effortlessly, choose your pick-up and destination point, select your bus stop, for a personalized and stress-free ride.
          </p>
        </div>
        <div className="flex flex-col items-center text-center ">
          <div className="flex items-center justify-center w-10 h-10 mb-4 text-xs text-gray-800 bg-gray-300 border-8 border-gray-200 rounded-full">2</div>
           <h2 className="mb-1 text-2xl font-medium">Transparent Stop-Based Pricing</h2>
          <p className="text-gray-700">
            Pay only for the distance you travel. With our bus stop-based fare system, no unpredictable geo-location and time-based charges.
          </p>
        </div>
        <div className="flex flex-col items-center text-center ">
          <div className="flex items-center justify-center w-10 h-10 mb-4 text-xs text-gray-800 bg-gray-300 border-8 border-gray-200 rounded-full">3</div>
           <h2 className="mb-1 text-2xl font-medium">Reduced Wait Times</h2>
          <p className="text-gray-700">
            Skip the queues and long waits at bus stops or parks. To-Go ensures quick and efficient ride allocation for all attendees.
          </p>
        </div>
        <div className="flex flex-col items-center text-center ">
          <div className="flex items-center justify-center w-10 h-10 mb-4 text-xs text-gray-800 bg-gray-300 border-8 border-gray-200 rounded-full">4</div>
           <h2 className="mb-1 text-2xl font-medium">Safe and Timely Travel</h2>
          <p className="text-gray-700">
            Get to your destination securely and on time. All riders and passengers are vetted for a safe, reliable experience.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EventAttendees;
