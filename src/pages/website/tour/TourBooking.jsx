import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { trackEvent } from "../../../metaPixel";
import {
  fetchTours,
  toggleExperience,
} from "../../../reducers/tourBookingSlice";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import tourImage from "../../../../assets/tour-profile.jpg";
import bookedProfile from "../../../../assets/booked-profile.png";
import { Link } from "react-router-dom";
import { tourService } from "@/services/tour";
import { newNotification } from "@/reducers/notificationReducer";
import { Skeleton } from "@mui/material";
import EmptyPage from "@/components/EmptyPage";

export default function TourBooking() {
  const dispatch = useDispatch();
  const { tours, status, bookedToursCount, selectedExperiences, totalAmount } =
    useSelector((state) => state.booking);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch data if not already loaded
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTours());
    }
  }, [status, dispatch]);

  const tour = tours.length > 0 ? tours[0] : null;

  const isExperienceSelected = (experienceIndex) => {
    const experience = tour.experiences.experiences[experienceIndex];
    return selectedExperiences.some(
      (e) =>
        e.tourId === tour.id &&
        e.experience.tour_experience === experience.tour_experience
    );
  };

  const handleProceedToPayment = async () => {
    setLoading(true);
    const id = tour.id;
    // Handle payment logic here
    const formData = new FormData();
    formData.append("full_name", name);
    formData.append("payment_method", "card");

    const dataSelectedExperience = await selectedExperiences.map(
      (experience) => {
        return {
          tour_experience: experience.experience.tour_experience,
          price: experience.experience.price,
        };
      }
    );
    formData.append(
      "experiences_selected",
      JSON.stringify({ experiences_selected: dataSelectedExperience })
    );
    formData.append("tour", tour.converging_point);
    formData.append("email", email);

    localStorage.setItem("tourTransactionInfo", JSON.stringify(formData));
    try {
      console.log("formData", formData.get("experiences_selected"));
      const response = await tourService.tourPayment(id, formData);
      if (response.status === 200) {
        dispatch(
          newNotification({
            message: "Please wait...",
            extraMessage: "You're being redirected to the payment page.",
            type: "success",
          })
        );

        console.log("response", response);
        // Redirect to payment page
        trackEvent("ButtonClick", { buttonName: "Redirected to payment page" });
        window.location.href = response.data.payment_url;
        setLoading(false);

        // Redirect to tour page with state
        // history.push("/tour", { paymentSuccess: true });
      }
    } catch (error) {
      console.error(error);
      setLoading(false);
      dispatch(
        newNotification({
          message: "Something went wrong!",
          extraMessage: "Please try again or send report",
          type: "error",
        })
      );
    }
  };

  return (
    <div className="max-w-4xl p-4 mx-auto my-8">
      <Link
        to="/tour"
        className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </Link>
      {tour ? (
        <>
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
              <img src={bookedProfile} alt="booked profile" />
              {bookedToursCount === 0 ? (
                <p>Be the first person to book this tour!</p>
              ) : (
                <p>
                  {bookedToursCount}{" "}
                  {bookedToursCount === 1 ? "person has" : "people have"} booked
                  this tour.
                </p>
              )}
            </div>
            <div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                className="w-full p-4 border border-gray-300 rounded"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full p-4 mt-2 border border-gray-300 rounded"
              />
            </div>
            {status === "loading" ? (
              <Skeleton
                variant="rectangular"
                width="100%"
                animation={"pulse"}
                height={200}
              />
            ) : (
              tour?.experiences.experiences.map((experience, index) => (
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
                    <span className="text-lg">
                      {experience.tour_experience}
                    </span>
                  </div>
                  <span className="text-lg border-l-2 border-[#B1B1B1] pl-4">
                    ₦{experience.price.toLocaleString()}
                  </span>
                </div>
              ))
            )}
          </div>
          <div className="mt-10">
            <div className="flex items-center justify-between mb-4 font-bold text-black">
              <span className="text-2xl">Total</span>
              <span className="text-2xl">₦{totalAmount.toLocaleString()}</span>
            </div>
            <Button
              className="w-full text-lg font-normal py-7 rounded-xl"
              onClick={handleProceedToPayment}
              disabled={
                selectedExperiences.length === 0 || name === "" || loading
              }
            >
              {loading ? "Processing..." : "Proceed to Pay"}
            </Button>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center w-full h-full">
          <EmptyPage text="No tour found! Please check back later" />
        </div>
      )}
    </div>
  );
}
