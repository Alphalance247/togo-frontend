import NavBar from "./NavBar";
import { useState, useEffect } from "react";
import { searchTrips, getRideRequestList } from "../../services/passenger";
import { useDispatch, useSelector } from "react-redux";
import { addTrips } from "../../reducers/tripsReducer";
import { newNotification } from "../../reducers/notificationReducer";
import { toggleLoader } from "../../reducers/loaderReducer";
import GooglePlacesSearch from "../common/GooglePlacesSearch";
import { RidePreference } from "./components/RidePreference";
import AvailableRides from "./AvailableRides";
import AvailableDrivers from "./AvailableDrivers";
import { Link } from "react-router-dom";
const Order = () => {
  const { token } = useSelector((state) => state.user);
  const [pickupValue, setPickupValue] = useState("");
  const [destinationValue, setDestinationValue] = useState("");
  const [clickedRide, setClickedRide] = useState(null);
  const [rideRequests, setRideRequests] = useState({
    accepted_ride_requests: [],
    counter_offers: [],
  });
  
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchRideRequests = async () => {
      try {
        dispatch(toggleLoader(true));
        const response = await getRideRequestList(token);
        setRideRequests(response.data);
      } catch (error) {
        console.error("Error fetching ride requests:", error);
        dispatch(
          newNotification({
            message: "Failed to load ride requests",
            type: "error",
          })
        );
      } finally {
        dispatch(toggleLoader(false));
      }
    };

    if (token) {
      fetchRideRequests();
    }
  }, [token, dispatch]);

  const handlePickupChange = (e) => {
    if (hasActiveRequests) return;
    setPickupValue(e.target.value);
  };

  const handleDestinationChange = (e) => {
    if (hasActiveRequests) return;
    setDestinationValue(e.target.value);
  };

  const handlePickupSelect = (place) => {
    if (hasActiveRequests) return;
    setPickupValue(place.name);
  };

  const handleDestinationSelect = (place) => {
    if (hasActiveRequests) return;
    setDestinationValue(place.name);
  };

  const handleSearchTrips = async () => {
    try {
      dispatch(toggleLoader(true));

      const credentials = {
        route_from: pickupValue,
        route_to: destinationValue,
        ...(clickedRide && { vehicle: clickedRide }),
      };
      
      const response = await searchTrips(token, credentials);
      if (response.status === 200) {
        dispatch(addTrips(response.data));
        setPickupValue("");
        setDestinationValue("");
        setClickedRide(null);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      dispatch(
        newNotification({
          message: "Something went wrong!",
          extraMessage: "Please try again or send report",
          type: "error",
        })
      );
    } finally {
      dispatch(toggleLoader(false));
    }
  };

  const hasActiveRequests = 
    rideRequests?.accepted_ride_requests?.length > 0 || 
    rideRequests?.counter_offers?.length > 0;

  return (
    <>
      <div className="max-w-[640px] w-[90%] mx-auto relative">
        <div className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal flex items-center justify-start mt-[2rem] mb-[1rem]">
          Orders
        </div>
        <div className="flex flex-col gap-4 justify-center items-center mb-[1.5rem]">
          <div className="relative w-full h-12 px-4 py-2 bg-zinc-100 rounded-xl flex flex-col justify-between items-center">
            <GooglePlacesSearch
              placeholder="Pickup Bus Stop"
              value={pickupValue}
              onChange={handlePickupChange}
              onPlaceSelect={handlePickupSelect}
              readOnly={hasActiveRequests}
              className={`input-email h-full w-full bg-zinc-100 text-stone-900 text-sm font-normal font-['Poppins'] leading-none outline-none ${
                hasActiveRequests ? 'opacity-50' : ''
              }`}
            />
          </div>

          <div className="relative w-full h-12 px-4 py-2 bg-zinc-100 rounded-xl flex justify-between items-center">
            <GooglePlacesSearch
              placeholder="Drop off Bus stop"
              value={destinationValue}
              onChange={handleDestinationChange}
              onPlaceSelect={handleDestinationSelect}
              readOnly={hasActiveRequests}
              className={`input-email h-full w-full bg-zinc-100 text-stone-900 text-sm font-normal font-['Poppins'] leading-none outline-none ${
                hasActiveRequests ? 'opacity-50' : ''
              }`}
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
              disabled={hasActiveRequests}
            />
          </div>
        </div>

        {hasActiveRequests ? (
          <AvailableDrivers rideRequests={rideRequests} />
        ) : (
          <AvailableRides />
        )}

        <div className="w-full mx-auto justify-center items-start gap-2 mt-8 mb-32 flex flex-col">
          <button
            onClick={handleSearchTrips}
            className="w-full mx-auto mt-[1rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-sm font-medium font-['Poppins'] leading-normal disabled:bg-opacity-50"
            disabled={!pickupValue || !destinationValue || hasActiveRequests}
          >
            Proceed
          </button>

          <Link
            to={"/passenger/request-ride"}
            className="w-full mx-auto flex-col justify-center items-start gap-2 flex"
          >
            <button className="w-full mx-auto mt-[1rem] text-center px-4 py-3 border border-stone-900 hover:bg-stone-900 hover:text-white rounded-[10px] text-stone-900 text-sm sm:text-base xs:text-[13px] font-medium font-['Poppins'] leading-normal">
              Request a Ride and Driver
            </button>
          </Link>

        </div>
        <div className="w-full mb-24">
          <NavBar currentRoute={"order"} />
        </div>
      </div>
    </>
  );
};

export default Order;