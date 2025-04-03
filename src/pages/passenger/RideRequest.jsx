import { useState, useEffect } from "react";
import { rideRequest } from "../../services/passenger";
import { useDispatch, useSelector } from "react-redux";
import { Bell } from "lucide-react";

import { addTrips } from "../../reducers/tripsReducer";
import { useNavigate } from "react-router-dom";
import { newNotification } from "../../reducers/notificationReducer";
import { toggleLoader } from "../../reducers/loaderReducer";
import GooglePlacesSearch from "../../pages/common/GooglePlacesSearch";

import { RidePreference } from "./components/RidePreference";
import NavigateBack from "@/components/NavigateBack";

const RequestRide = ({ setIsWaitForRider, setIsWaitForRiderMessage }) => {
  const { token } = useSelector((state) => state.user);
  const [pickupValue, setPickupValue] = useState("");
  const [destinationValue, setDestinationValue] = useState("");
  const [clickedRide, setClickedRide] = useState(null);
  const [rideOffer, setRideOffer] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handlePickupChange = (e) => {
    setPickupValue(e.target.value);
  };

  const handleDestinationChange = (e) => {
    setDestinationValue(e.target.value);
  };

  const handlePickupSelect = (place) => {
    setPickupValue(place.name);
  };

  const handleDestinationSelect = (place) => {
    setDestinationValue(place.name);
  };

  const handleRequestRide = async () => {
    try {
      dispatch(toggleLoader(true));

      const credentials = {
        route_from: pickupValue,
        route_to: destinationValue,
        price: Number(rideOffer),
        ...(clickedRide && { vehicle_preference: clickedRide }),
      };

      const response = await rideRequest(token, credentials);
      if (response.status === 201) {
        dispatch(toggleLoader(false));
        console.log(response.data);
        setPickupValue("");
        setDestinationValue("");
        setClickedRide(null);
        setRideOffer("");
        setIsWaitForRider(true);
        setIsWaitForRiderMessage(
          "Please, wait for driver to accept your ride offer, make a counter offer & then, you proceed to pay."
        );
        navigate(`/passenger/home`);
      }
    } catch (error) {
      console.error("Error sending data:", error);
      dispatch(toggleLoader(false));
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
    <>
      <div className="max-w-[640px] w-[90%] mx-auto relative">
        <div className="mb-8">
          <NavigateBack
            currentRoute="Ride Request"
            previousRoute={"settings"}
            currentRouteWidth=""
            inbox={true}
          />
        </div>

        <div className="flex flex-col gap-4 justify-center items-center mb-[1.5rem]">
          <div className="relative w-full h-12 px-4 py-2 bg-zinc-100 rounded-xl flex flex-col justify-between items-center">
            <GooglePlacesSearch
              placeholder="Pickup Bus Stop"
              value={pickupValue}
              onChange={handlePickupChange}
              onPlaceSelect={handlePickupSelect}
              className="input-email h-full w-full bg-zinc-100 text-stone-900 text-sm font-normal font-['Poppins'] leading-none outline-none"
            />
          </div>

          <div className="relative w-full h-12 px-4 py-2 bg-zinc-100 rounded-xl flex justify-between items-center">
            <GooglePlacesSearch
              placeholder="Drop off Bus stop"
              value={destinationValue}
              onChange={handleDestinationChange}
              onPlaceSelect={handleDestinationSelect}
              className="input-email h-full w-full bg-zinc-100 text-stone-900 text-sm font-normal font-['Poppins'] leading-none outline-none"
            />
          </div>
        </div>

        <div className="flex w-full flex-col gap-4 justify-center mb-[1rem]">
          <p className="text-stone-900 text-sm font-normal font-['Poppins'] leading-none">
            Ride Preference
          </p>
          <div>
            <RidePreference
              clickedRide={clickedRide}
              setClickedRide={setClickedRide}
            />
          </div>
        </div>

        <div className="w-full bg-[#f8f8f8] border border-[#f5f5f5] shadow-lg p-6 rounded-[12px]">
          <h3 className="font-medium">My Ride Offer</h3>
          <div className="relative">
            <span className="absolute left-3 top-[22%] font-bold">N</span>
            <input
              className="px-6 py-2 rounded-[12px] w-full outline-none border border-[#B9B9B9] bg-[#f5f5f5] shadow-sm focus:shadow-2xl"
              type="text"
              placeholder="500"
              value={rideOffer ? Number(rideOffer).toLocaleString() : ""}
              onChange={(e) => {
                const numericValue = e.target.value.replace(/[^0-9]/g, "");
                setRideOffer(numericValue);
              }}
            />
          </div>
          {/* <div className="flex justify-between mt-4">
            <div className="font-bold text-sm">Min Offer: 450</div>
            <div className="font-bold text-sm">Max Offer: 650</div>
          </div> */}
        </div>

        {/* <div className="flex gap-2 items-center mt-4">
          <div
            className={`bg-sky-100 text-sky-500 w-12 h-12 rounded-full flex items-center justify-center`}
          >
            <Bell className="h-4 w-4 animate-ping" />
          </div>
          <p className="text-[13.75px] font-medium text-xs sm:text-sm">
            Minimum & Maximum Ride Offers are directly set by the drivers and
            not To Go.
          </p>
        </div> */}

        <div className="w-full mx-auto justify-center items-start gap-2 mt-8 mb-32 flex">
          <button
            onClick={handleRequestRide}
            className="w-full mx-auto mt-[1rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-sm font-medium font-['Poppins'] leading-normal disabled:bg-opacity-50"
            disabled={!pickupValue || !destinationValue || !rideOffer}
          >
            Request for Ride and Driver
          </button>
        </div>
      </div>
    </>
  );
};
export default RequestRide;
