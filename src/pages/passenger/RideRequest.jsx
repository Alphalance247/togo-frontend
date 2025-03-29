import NavBar from "./NavBar";
import { useState, useEffect, useRef } from "react";
import { searchBusStops } from "../../services/passenger";
import { searchTrips } from "../../services/passenger";
import { useDispatch, useSelector } from "react-redux";
import { Bell } from "lucide-react";

import { addTrips } from "../../reducers/tripsReducer";
import { useNavigate } from "react-router-dom";
import { newNotification } from "../../reducers/notificationReducer";
import { toggleLoader } from "../../reducers/loaderReducer";

import { RidePreference } from "./components/RidePreference";
import NavigateBack from "@/components/NavigateBack";

const RequestRide = ({setIsWaitForRiderMessage}) => {
  const { token } = useSelector((state) => state.user);
  const [pickupValue, setPickupValue] = useState("");
  const [destinationValue, setDestinationValue] = useState("");
  const [clickedRide, setClickedRide] = useState(null);

  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] =
    useState(false);
  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const pickupWrapperRef = useRef(null);
  const destinationWrapperRef = useRef(null);

  const handleSelectPickup = async (event) => {
    const search = event.target.value;
    setPickupValue(search);
    const response = await searchBusStops(token, search);
    setPickupSuggestions(response.data?.results);
    setShowPickupSuggestions(true);
    console.log(`search: ${search}`);
    console.log(`response: ${response.data?.results}`);
  };
  const handleSelectDestination = async (event) => {
    const search = event.target.value;
    setDestinationValue(search);
    const response = await searchBusStops(token, search);
    setDestinationSuggestions(response.data?.results);
    setShowDestinationSuggestions(true);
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
        dispatch(toggleLoader(false));
        console.log(response.data);
        dispatch(addTrips(response.data));
        // navigate(`/passenger/available_rides`);
        setPickupValue("");
        setDestinationValue("");
        setClickedRide(null);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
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

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        pickupWrapperRef.current &&
        !pickupWrapperRef.current.contains(event.target)
      ) {
        setShowPickupSuggestions(false);
      }
      if (
        destinationWrapperRef.current &&
        !destinationWrapperRef.current.contains(event.target)
      ) {
        setShowDestinationSuggestions(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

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
          <div
            ref={pickupWrapperRef}
            className="relative w-full h-12 px-4 py-2 bg-zinc-100 rounded-xl flex  flex-coljustify-between items-center"
          >
            <input
              type="text"
              value={pickupValue}
              onChange={(e) => {
                handleSelectPickup(e);
              }}
              className="input-email h-full w-full bg-zinc-100 text-stone-900 text-sm font-normal font-['Poppins'] leading-none outline-none"
              placeholder="Pickup Bus Stop"
            />
            {showPickupSuggestions && pickupSuggestions?.length > 0 && (
              <ul
                className={`absolute z-10 top-full left-0 right-0 bg-white border border-gray-200 rounded-md mt-1 shadow-lg ${
                  pickupValue ? "block" : "hidden"
                }`}
              >
                {pickupSuggestions.map((pickup, index) => (
                  <li
                    key={index}
                    className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                    onClick={() => {
                      setPickupValue(pickup);
                      setShowPickupSuggestions(false);
                    }}
                  >
                    {pickup}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div
            ref={destinationWrapperRef}
            className="relative w-full h-12 px-4 py-2 bg-zinc-100 rounded-xl flex justify-between items-center"
          >
            <input
              type="text"
              value={destinationValue}
              onChange={(e) => {
                handleSelectDestination(e);
              }}
              className="input-email h-full w-full bg-zinc-100 text-stone-900 text-sm font-normal font-['Poppins'] leading-none outline-none"
              placeholder="Drop off Bus stop"
            />
            {showDestinationSuggestions &&
              destinationSuggestions?.length > 0 && (
                <ul
                  className={`absolute z-10 top-full left-0 right-0 bg-white border border-gray-200 rounded-md mt-1 shadow-lg ${
                    destinationValue ? "block" : "hidden"
                  }`}
                >
                  {destinationSuggestions.map((destination, index) => (
                    <li
                      key={index}
                      className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                      onClick={() => {
                        setDestinationValue(destination);
                        setDestinationSuggestions(false);
                      }}
                    >
                      {destination}
                    </li>
                  ))}
                </ul>
              )}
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
            <span className="absolute left-3 top-[23%] font-bold">N</span>
            <input
              className="px-6 py-2 rounded-[12px] w-full outline-none border border-[#B9B9B9] bg-[#f5f5f5] shadow-sm focus:shadow-2xl"
              type="text"
              placeholder="500"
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
            onClick={handleSearchTrips}
            className="w-full mx-auto mt-[1rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-sm font-medium font-['Poppins'] leading-normal disabled:bg-opacity-50"
            disabled={!pickupValue || !destinationValue}
          >
            Request for Ride and Driver
          </button>
        </div>
      </div>
    </>
  );
};
export default RequestRide;
