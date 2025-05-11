import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTours, selectTour } from "../../../reducers/tourBookingSlice";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Flame } from "lucide-react";
import tourImage from "../../../../assets/tour-profile.jpg";
import { toggleLoader } from "@/reducers/loaderReducer";
import EmptyPage from "@/components/EmptyPage";
import { Link } from "react-router-dom";
import { newNotification } from "@/reducers/notificationReducer";

export default function TourList() {
  const dispatch = useDispatch();
  const { tours, status, error } = useSelector((state) => state.booking);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTours());
    }
  }, [status, dispatch]);

  useEffect(() => {
    if (status === "loading" || status === "idle") {
      dispatch(toggleLoader(true));
    } else if (status === "failed") {
      dispatch(
        newNotification({
          message: "Something went wrong",
          extraMessage: "Please try again, or contact support",
          type: "",
        })
      );
      dispatch(toggleLoader(false));
    } else {
      dispatch(toggleLoader(false));
    }
  }, [status, dispatch]);


  if (tours?.results?.length === 0) {
    return (
      <div className="flex justify-center ml-4">
        <EmptyPage text={"Tours not available. Coming soon."} />
      </div>
    );
  }

  console.log(`tours?.results: ${JSON.stringify(tours?.results)}`)


  return (
    <div className="max-w-5xl p-4 mx-auto my-16 space-y-8">
      <h1 className="mb-8 text-3xl font-bold">Available Tours</h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Displaying only the last created tour */}
        {tours?.results?.length > 0 && tours?.results[0]?.experiences?.experiences?.length > 0 && (
          <Card
            key={tours?.results[0]?.id} 
            className="relative overflow-hidden text-white bg-black"
          >
            <img
              src={tourImage}
              alt="tour background Image"
              className="absolute inset-0 z-10 object-contain"
            />
            <div className="absolute inset-0 z-10 object-contain bg-gradient-to-br from-gray-900/70 to-black/50" />
            <CardContent className="flex items-center justify-between h-full p-4 min-h-28">
              <div className="relative z-20">
                <div className="flex items-center gap-2 mb-2 font-normal text-white">
                  <Flame className="w-5 h-5 text-orange-500" />
                  <span className="text-lg font-semibold">
                    ExploreFest 2025 - Tour By To Go
                  </span>
                </div>
                {/* <p className="mt-2 font-medium text-md">Tour Experiences</p>
                {tours[0]?.experiences?.experiences?.map((experience, index) => (
                  <div
                    className="flex items-center justify-between"
                    key={index}
                  >
                    <div>
                      <p className="mt-2 text-xs font-medium">
                        - {experience.tour_experience}
                      </p>
                    </div>
                  </div>
                ))} */}
              </div>
              <div className="relative z-20 justify-end">
                <Link
                  to={`/register-tour/${tours?.results[0]?.id}`}
                  className="text-white bg-[#343434] text-nowrap p-3 rounded-lg hover:bg-black font-normal"
                >
                  Book For Event
                </Link>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
