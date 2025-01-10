// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   fetchTours,
//   toggleExperience,
// } from "../../../reducers/tourBookingSlice";
// import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

// export default function TourList() {
//   const dispatch = useDispatch();
//   const { tours, status, error, selectedExperiences } = useSelector(
//     (state) => state.booking
//   );

//   useEffect(() => {
//     if (status === "idle") {
//       dispatch(fetchTours());
//     }
//   }, [status, dispatch]);

//   if (status === "loading") {
//     return <div>Loading tours...</div>;
//   }

//   if (status === "failed") {
//     return <div>Error: {error}</div>;
//   }

//   const isExperienceSelected = (tourId, experienceIndex) => {
//     const tour = tours.find((tour) => tour.id === tourId);
//     return selectedExperiences.some(
//       (e) =>
//         e.tourId === tourId &&
//         e.experience.tour_experience ===
//           tour?.experiences?.experiences[experienceIndex]?.tour_experience
//     );
//   };

//   const formatTime = (time) => {
//     const [hours, minutes, seconds] = time.split(":");
//     const formattedHours = hours % 12 || 12;
//     const period = hours >= 12 ? "PM" : "AM";
//     return `${formattedHours}:${minutes}${period}`;
//   };
//   return (
//     <div className="space-y-8">
//       <h2 className="text-2xl font-bold">Available Tours and Experiences</h2>
//       {tours
//         ?.filter((tour) => tour.experiences.experiences?.length > 0)
//         .map((tour) => (
//           <Card key={tour.id} className="p-4">
//             <CardHeader>
//               <CardTitle>{tour.converging_point}</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <p>Date: {tour.date}</p>
//               <p>
//                 Time: {formatTime(tour.start_time)} - {formatTime(tour.end_time)}
//               </p>
//               {tour.pick_day && <p>Days: {tour.pick_day.days.join(", ")}</p>}
//               <div className="mt-4">
//                 <h3 className="mb-2 text-lg font-semibold">Experiences:</h3>
//                 {tour.experiences.experiences.map((experience, index) => (
//                   <div
//                     key={index}
//                     className="flex items-center justify-between py-2 border-b"
//                   >
//                     <div className="flex items-center gap-3">
//                       <input
//                         type="checkbox"
//                         checked={isExperienceSelected(tour.id, index)}
//                         onChange={() =>
//                           dispatch(
//                             toggleExperience({
//                               tourId: tour.id,
//                               experienceIndex: index,
//                             })
//                           )
//                         }
//                         className="w-5 h-5"
//                       />
//                       <span className="text-lg">
//                         {experience.tour_experience}
//                       </span>
//                     </div>
//                     <span className="text-lg">
//                       ₦{experience.price.toLocaleString()}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//     </div>
//   );
// }

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTours, selectTour } from "../../../reducers/tourBookingSlice";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Flame } from "lucide-react";
import tourImage from "../../../../assets/tour-profile.jpg";

export default function TourList() {
  const dispatch = useDispatch();
  const { tours, status, error } = useSelector((state) => state.booking);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTours());
    }
  }, [status, dispatch]);

  if (status === "loading") {
    return <div className="p-8 text-center">Loading tours...</div>;
  }

  if (status === "failed") {
    return <div className="p-8 text-center text-red-500">Error: {error}</div>;
  }

  const formatTime = (time) => {
    const [hours, minutes] = time.split(":");
    const formattedHours = hours % 12 || 12;
    const period = hours >= 12 ? "PM" : "AM";
    return `${formattedHours}:${minutes} ${period}`;
  };

  return (
    <div className="my-16 space-y-8">
      <h1 className="mb-8 text-3xl font-bold">Available Tours</h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tours
          ?.filter((tour) => tour.experiences.experiences?.length > 0)
          .map((tour) => (
            <Card
              key={tour.id}
              className="relative overflow-hidden text-white bg-black"
            >
              <img
                src={tourImage}
                alt="tour backgroud Image"
                className="absolute inset-0 z-10 object-contain"
              />
              <div className="absolute inset-0 z-10 object-contain bg-gradient-to-br from-gray-900/70 to-black/50" />
              <CardContent className="flex items-center justify-between h-full p-4">
                <div className="relative z-20">
                  <div className="flex items-center gap-2 mb-2 text-white">
                    <Flame className="w-5 h-5 text-orange-500" />
                    <span>Signature Event:</span>
                  </div>
                  <h2 className="text-xl">
                    {tour.converging_point}
                  </h2>
                  <p className="text-gray-300">
                    {formatTime(tour.start_time)} - {formatTime(tour.end_time)}
                  </p>
                </div>
                <div className="relative z-20 justify-end">
                  <Button
                    onClick={() => dispatch(selectTour(tour.id))}
                    className="text-white bg-[#343434] hover:bg-black"
                  >
                    Book Tour
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  );
}
