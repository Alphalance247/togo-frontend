// import { CiSearch } from 'react-icons/ci';
// import { CiLocationOn } from 'react-icons/ci';
import arrowDown from "../../../assets/rider-arrow-down.png";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Car from "../../../assets/Motor-car.png";
import Bus from "../../../assets/Bus 1.png";
import Rickshaw from "../../../assets/Rickshaw.png";
import Bike from "../../../assets/MotorXL.png";
import NavBar from "./NavBar";
import { useState, useEffect, useRef } from "react";
import { searchBusStops, searchOptions } from "../../services/passenger";
import { searchTrips } from "../../services/passenger";
import { useDispatch, useSelector } from "react-redux";
import SearchLoader from "../passenger/SearchLoader";
import { addTrips } from "../../reducers/tripsReducer";
import { useNavigate } from "react-router-dom";
import { newNotification } from "../../reducers/notificationReducer";
import { toggleLoader } from "../../reducers/loaderReducer";
import { wordMatches } from "../../utils";
import { radioCheckedIcon, radioUnCheckedIcon } from "../../../assets";
import { RidePreference } from "./components/RidePreference";
import AvailableRides from "./AvailableRides";

const Order = () => {
  const [isClickedRides, setIsClickedRides] = useState([
    false,
    false,
    false,
    false,
  ]);
  const { token } = useSelector((state) => state.user);
  const [optionsToSearch, setOptionsToSearch] = useState({});
  const [pickupValue, setPickupValue] = useState("");
  const [destinationValue, setDestinationValue] = useState("");

  // const [searchTerm, setSearchTerm] = useState("");
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] =
    useState(false);
  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchLoader, setSearchLoader] = useState(false);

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
    if (
      !pickupValue ||
      !destinationValue ||
      !selectedPriceRange ||
      !isClickedRides.includes(true)
    ) {
      dispatch(
        newNotification({
          message: "Please fill in all the fields",
          type: "warning",
        })
      );
      return;
    }
    try {
      setSearchLoader(true);
      const vehicleTypeIndex = isClickedRides.findIndex(
        (ride) => ride === true
      );

      console.log(vehicleTypeIndex);

      const dataObj = {
        route_from: pickupValue,
        route_to: destinationValue,
        // vehicle_type: optionsToSearch?.vehicle_types[vehicleTypeIndex].type,
      };
      const response = await searchTrips(token, dataObj);
      if (response.status === 200) {
        setSearchLoader(false);
        console.log(response.data);
        dispatch(addTrips(response.data.trips));
        navigate(`/passenger/available_rides`);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setSearchLoader(false);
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
      // Handle both mouse and touch events
      if (pickupWrapperRef.current && !pickupWrapperRef.current.contains(event.target)) {
        setShowPickupSuggestions(false);
      }
      if (destinationWrapperRef.current && !destinationWrapperRef.current.contains(event.target)) {
        setShowDestinationSuggestions(false);
      }
    }
  
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
  
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  return (
    <>
      <div className="max-w-[640px] w-[90%] mx-auto relative">
        {searchLoader && <SearchLoader />}
        <div className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal flex items-center justify-start mt-[2rem] mb-[1rem]">
          Orders
        </div>
        <div className="flex flex-col gap-4 justify-center items-center mb-[1.5rem]">
          <div ref={pickupWrapperRef}  className="relative w-full h-12 px-4 py-2 bg-zinc-100 rounded-xl flex  flex-coljustify-between items-center">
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

          <div ref={destinationWrapperRef} className="relative w-full h-12 px-4 py-2 bg-zinc-100 rounded-xl flex justify-between items-center">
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
            <RidePreference />
            
          </div>
        </div>

        <AvailableRides />

        <div className="w-full mx-auto justify-center items-start gap-2 mt-8 mb-32 flex">
          <button
            onClick={handleSearchTrips}
            className="w-full mx-auto mt-[1rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-sm font-medium font-['Poppins'] leading-normal"
          >
            Proceed
          </button>
        </div>
        <div className="w-full mb-24">
          <NavBar currentRoute={"order"} />
        </div>
      </div>
    </>
  );
};
export default Order;
