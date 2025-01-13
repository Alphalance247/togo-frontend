import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  backToList,
  toggleExperience,
} from "../../../reducers/tourBookingSlice";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import tourImage from "../../../../assets/tour-profile.jpg";
import bookedProfile from "../../../../assets/booked-profile.png";

export default function TourDetails() {
  const dispatch = useDispatch();
  const { tours, bookedToursCount, selectedTourId, selectedExperiences, totalAmount } =
    useSelector((state) => state.booking);
  const tour = tours.find((t) => t.id === selectedTourId);

  if (!tour) return null;

  const isExperienceSelected = (experienceIndex) => {
    const experience = tour.experiences.experiences[experienceIndex];
    return selectedExperiences.some(
      (e) =>
        e.tourId === tour.id &&
        e.experience.tour_experience === experience.tour_experience
    );
  };

  return (
    <div className="max-w-4xl p-4 mx-auto my-8">
      <button
        onClick={() => dispatch(backToList())}
        className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Tours
      </button>
      <h1 className="mb-8 text-3xl font-bold">Get Ready To Tour</h1>

      <Card className="relative mb-8 overflow-hidden text-white">
        <img
          src={tourImage}
          alt="tour backgroud Image"
          className="absolute inset-0 z-10 object-contain w-full "
        />
        <div className="absolute inset-0 z-10 object-contain bg-gradient-to-br from-gray-900/70 to-black/50" />
        <CardContent className="flex items-center justify-between h-full p-4 min-h-28">
          <div className="relative z-20">
            <div className="flex items-center gap-2 mb-2 font-normal text-white">
              <Flame className="w-5 h-5 text-orange-500" />
              <span>ExploreFest 2025 - Tour By To Go</span>
            </div>
          </div>
          <div className="relative z-20 justify-end">
            <Button className="text-white bg-[#343434] py-6 hover:bg-black font-normal">
              Book For Event
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <div className="flex items-center gap-4">
            <img
              src={bookedProfile}
              alt="booked profile"
            />
            <p>You and {bookedToursCount} others are booked</p>
          </div>
        <div>
          <input
            type="text"
            placeholder="Name"
            className="w-full p-4 border border-gray-300 rounded"
          />
        </div>
        {tour.experiences.experiences.map((experience, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 rounded-2xl my-2 bg-[#F3F3F3]"
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={isExperienceSelected(index)}
                onChange={() =>
                  dispatch(
                    toggleExperience({
                      tourId: tour.id,
                      experienceIndex: index,
                    })
                  )
                }
                className="w-5 h-5"
              />
              <span className="text-lg">{experience.tour_experience}</span>
            </div>
            <span className="text-lg border-l-2 border-[#B1B1B1] pl-4">
              ₦{experience.price.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <div className="flex items-center justify-between mb-4 font-bold text-black">
          <span className="text-2xl">Total</span>
          <span className="text-2xl">₦{totalAmount.toLocaleString()}</span>
        </div>
        <Button
          className="w-full text-lg font-normal py-7 rounded-xl"
          onClick={() => handleProceedToPayment(tour)}
          disabled={selectedExperiences.length === 0}
        >
          Proceed to Pay
        </Button>
      </div>
    </div>
  );
}
