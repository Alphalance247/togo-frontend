import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  backToList,
  toggleExperience,
} from "../../../reducers/tourBookingSlice";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import tourImage from "../../../../assets/tour-profile.jpg";

export default function TourDetails({ handleProceedToPayment }) {
  const dispatch = useDispatch();
  const { tours, selectedTourId, selectedExperiences, totalAmount } =
    useSelector((state) => state.booking);
  const tour = tours.find((t) => t.id === selectedTourId);

  if (!tour) return null;

  const formatTime = (time) => {
    const [hours, minutes] = time.split(":");
    const formattedHours = hours % 12 || 12;
    const period = hours >= 12 ? "PM" : "AM";
    return `${formattedHours}:${minutes} ${period}`;
  };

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
      <h1 className="mb-8 text-3xl font-bold">Book Tour</h1>

      <Card className="relative mb-8 overflow-hidden text-white">
        <img
          src={tourImage}
          alt="tour backgroud Image"
          className="absolute inset-0 z-10 object-contain w-full "
        />
        <div className="absolute inset-0 z-10 object-contain bg-gradient-to-br from-gray-900/70 to-black/50" />
        <CardHeader className="relative z-20">
          <div className="flex items-center gap-2 mb-2 text-orange-500">
            <Flame className="w-5 h-5" />
            <span className="font-semibold">Signature Event:</span>
          </div>
          <CardTitle className="text-3xl">{tour.converging_point}</CardTitle>
          <div className="mt-2 text-gray-300">
            <p>
              {formatTime(tour.start_time)} - {formatTime(tour.end_time)}
            </p>
            {tour.pick_day && (
              <p className="mt-1 text-sm">
                Available: {tour.pick_day.days.slice().reverse().join(", ")}
              </p>
            )}
          </div>
        </CardHeader>
      </Card>

      <div className="space-y-6">
        <div>
            <input type="text" placeholder="Name" className="w-full p-4 border border-gray-300 rounded" />
        </div>
        <h2 className="text-2xl font-bold">Available Experiences</h2>
        {tour.experiences.experiences.map((experience, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-2 border-b"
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
            <span className="text-lg">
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
          className="w-full py-6"
          onClick={handleProceedToPayment}
          disabled={selectedExperiences.length === 0}
        >
          Proceed to Pay
        </Button>
      </div>
    </div>
  );
}
