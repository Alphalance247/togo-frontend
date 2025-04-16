import { useState, useEffect } from "react";
import { rideRequest, UpdateRideRequestOffer } from "../../services/passenger";
import { useDispatch, useSelector } from "react-redux";
import { Bell } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { newNotification } from "../../reducers/notificationReducer";
import { toggleLoader } from "../../reducers/loaderReducer";
import GooglePlacesSearch from "../../pages/common/GooglePlacesSearch";
import { RidePreference } from "./components/RidePreference";
import NavigateBack from "@/components/NavigateBack";

const RequestRide = ({ setIsWaitForRider, setIsWaitForRiderMessage }) => {
  const { token } = useSelector((state) => state.user);
  const [searchParams] = useSearchParams();
  const riderId = searchParams.get("riderId");
  const rideRequestId = searchParams.get("rideRequestId");
  const minPrice = searchParams.get("min_price");
  const maxPrice = searchParams.get("max_price");
  const pickup = searchParams.get("pickup");
  const destination = searchParams.get("destination");
  const CounterOfferId = searchParams.get("CounterOfferId");

  // Initialize state with URL params if they exist
  const [pickupValue, setPickupValue] = useState(pickup || "");
  const [destinationValue, setDestinationValue] = useState(destination || "");
  const [clickedRide, setClickedRide] = useState(null);
  const [rideOffer, setRideOffer] = useState(null);
  const [offerError, setOfferError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validateOffer = (value) => {
    if (!value) {
      return false;
    }

    if (riderId && minPrice && maxPrice) {
      const numValue = Number(value);
      if (numValue < Number(minPrice) || numValue > Number(maxPrice)) {
        return false;
      }
    }

    return true;
  };

  const handleOfferChange = (e) => {
    const numericValue = e.target.value.replace(/[^0-9]/g, "");
    setRideOffer(numericValue);

    // Set error message here instead of in validateOffer
    if (riderId && minPrice && maxPrice) {
      const numValue = Number(numericValue);
      if (numValue < Number(minPrice) || numValue > Number(maxPrice)) {
        setOfferError(
          `Offer must be between ${Number(
            minPrice
          ).toLocaleString()} and ${Number(maxPrice).toLocaleString()}`
        );
      } else {
        setOfferError("");
      }
    } else {
      setOfferError("");
    }
  };

  const handlePickupChange = (e) => {
    if (pickup) return; // Prevent changes if pickup is in URL
    setPickupValue(e.target.value);
  };

  const handleDestinationChange = (e) => {
    if (destination) return; // Prevent changes if destination is in URL
    setDestinationValue(e.target.value);
  };

  const handlePickupSelect = (place) => {
    if (pickup) return; // Prevent changes if pickup is in URL
    setPickupValue(place.name);
  };

  const handleDestinationSelect = (place) => {
    if (destination) return; // Prevent changes if destination is in URL
    setDestinationValue(place.name);
  };

  const handleRequestRide = async () => {
    try {
      dispatch(toggleLoader(true));

      let credentials;

      if (!riderId) {
        credentials = {
          route_from: pickupValue,
          route_to: destinationValue,
          price: rideOffer,
          ...(clickedRide && { vehicle_preference: clickedRide }),
        };
      } else {
        credentials = {
          price: rideOffer,
          counter_offer_id: CounterOfferId,
        };
      }

      const response = !riderId
        ? await rideRequest(token, credentials)
        : await UpdateRideRequestOffer(token, rideRequestId, credentials);
      if (response.status === 201 || response.status === 200) {
        dispatch(toggleLoader(false));
        setPickupValue("");
        setDestinationValue("");
        setClickedRide(null);
        setRideOffer("");
        setIsWaitForRider(true);

        riderId
          ? setIsWaitForRiderMessage(
              "Please, wait for driver to accept your ride order, then, proceed to pay."
            )
          : setIsWaitForRiderMessage(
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
              readOnly={!!pickup}
            />
          </div>

          <div className="relative w-full h-12 px-4 py-2 bg-zinc-100 rounded-xl flex justify-between items-center">
            <GooglePlacesSearch
              placeholder="Drop off Bus stop"
              value={destinationValue}
              onChange={handleDestinationChange}
              onPlaceSelect={handleDestinationSelect}
              readOnly={!!destination}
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
              disabled={!!riderId}
            />
          </div>
        </div>

        <div className="w-full bg-[#f8f8f8] border border-[#f5f5f5] shadow-lg p-6 rounded-[12px]">
          <h3 className="font-medium">My Ride Offer</h3>
          <div className="relative">
            <span className="absolute left-3 top-[22%] font-bold">N</span>
            <input
              className={`px-6 py-2 rounded-[12px] w-full outline-none border ${
                offerError ? "border-red-500" : "border-[#B9B9B9]"
              } bg-[#f5f5f5] shadow-sm focus:shadow-2xl`}
              type="text"
              placeholder="500"
              value={rideOffer ? Number(rideOffer).toLocaleString() : ""}
              onChange={handleOfferChange}
            />
          </div>
          {offerError && (
            <p className="text-red-500 text-sm mt-2">{offerError}</p>
          )}
          {riderId && minPrice && maxPrice && (
            <div className="flex justify-between mt-4">
              <div className="font-bold text-sm">
                Min Offer: {Number(minPrice).toLocaleString()}
              </div>
              <div className="font-bold text-sm">
                Max Offer: {Number(maxPrice).toLocaleString()}
              </div>
            </div>
          )}
        </div>

        {riderId && minPrice && maxPrice && (
          <div className="flex gap-2 items-center mt-4">
            <div className="bg-sky-100 text-sky-500 w-12 h-12 rounded-full flex items-center justify-center">
              <Bell className="h-4 w-4 animate-ping" />
            </div>
            <p className="text-[13.75px] font-medium text-xs sm:text-sm">
              Minimum & Maximum Ride Offers are directly set by the drivers and
              not To Go.
            </p>
          </div>
        )}

        <div className="w-full mx-auto justify-center items-start gap-2 mt-8 mb-32 flex">
          <button
            onClick={handleRequestRide}
            className="w-full mx-auto mt-[1rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-sm font-medium font-['Poppins'] leading-normal disabled:bg-opacity-50"
            disabled={
              !pickupValue ||
              !destinationValue ||
              !rideOffer ||
              !validateOffer(rideOffer)
            }
          >
            {!riderId
              ? "Request for Ride and Driver"
              : "Send Your Improved offer"}
          </button>
        </div>
      </div>
    </>
  );
};

export default RequestRide;
