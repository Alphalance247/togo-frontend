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
import { useState, useEffect } from "react";
import { searchOptions } from "../../services/passenger";
import { searchTrips } from "../../services/passenger";
import { useDispatch, useSelector } from "react-redux";
import SearchLoader from "../passenger/SearchLoader";
import { addTrips } from "../../reducers/tripsReducer";
import { useNavigate } from "react-router-dom";
import { newNotification } from "../../reducers/notificationReducer";
import { toggleLoader } from "../../reducers/loaderReducer";
import { wordMatches } from "../../utils";

const Order = () => {
  const [isClickedRides, setIsClickedRides] = useState([
    false,
    false,
    false,
    false,
  ]);
  const { token } = useSelector((state) => state.user);
  const [optionsToSearch, setOptionsToSearch] = useState({});
  const [isPriceRangeClicked, setIsPriceRangeClicked] = useState(false);
  const [pickupValue, setPickupValue] = useState("");
  const [destinationValue, setDestinationValue] = useState("");

  // const [searchTerm, setSearchTerm] = useState("");
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] =
    useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchLoader, setSearchLoader] = useState(false);
  const [selectedPriceRange, setSelectedPriceRange] = useState("");
  const fixedPriceRanges = [
    "100 - 500",
    "550 - 1000",
    "1000 - 2000",
    "2050 - 4000",
    "4050 - 7000",
    "Above 7050",
  ];

  useEffect(() => {
    const getSearchOptions = async () => {
      try {
        dispatch(toggleLoader(true));
        const response = await searchOptions(token);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          setOptionsToSearch(response.data);
        }
      } catch (error) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Something went wrong!",
            extraMessage: "Please try again or send report",
            type: "error",
          })
        );
        console.error(error);
      }
    };
    getSearchOptions();
  }, [dispatch, token]);

  const handleSelectPrice = () => {
    setIsPriceRangeClicked(!isPriceRangeClicked);
  };

  const handleSelectPickup = (event) => {
    setPickupValue(event.target.value);
    console.log(event.target.value);
    setShowPickupSuggestions(true);

    // setSearchTerm(event.target.value);
  };
  const handleSelectDestination = (event) => {
    setDestinationValue(event.target.value);
    // setSearchTerm(event.target.value);
    setShowDestinationSuggestions(true);
  };

  const handleClick = (id) => {
    const updated = isClickedRides.map((_isClick, index) => {
      if (index === id) {
        return true;
      } else {
        return false;
      }
    });
    setIsClickedRides(updated);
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
      let prices = selectedPriceRange.split("-");
      let min_price = prices[0];
      let max_price = prices[1];

      console.log(vehicleTypeIndex);

      const dataObj = {
        route_from: pickupValue,
        route_to: destinationValue,
        vehicle_type: optionsToSearch?.vehicle_types[vehicleTypeIndex].type,
        min_price,
        max_price,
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

  const handleSelectedPrice = (id) => {
    const priceRangeSelected = fixedPriceRanges.find(
      (price, index) => index === id
    );
    setSelectedPriceRange(priceRangeSelected);
    setIsPriceRangeClicked(false);
  };

  return (
    <>
      <div className="max-w-[390px] w-[90%] mx-auto">
        {searchLoader && <SearchLoader />}
        <div className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal flex items-center justify-start mt-[2rem] mb-[1rem]">
          Orders
        </div>
        <div className="flex flex-col gap-4 justify-center items-center mb-[1.5rem]">
          <div className="relative w-full h-12 px-4 py-2 bg-zinc-100 rounded-xl flex  flex-coljustify-between items-center">
            <input
              type="text"
              value={pickupValue}
              onChange={(e) => {
                handleSelectPickup(e);
              }}
              className="input-email h-full bg-zinc-100 text-stone-900 text-sm font-normal font-['Poppins'] leading-none outline-none"
              placeholder="Pickup"
            />
            {showPickupSuggestions &&
              optionsToSearch?.route_from?.length > 0 && (
                <ul
                  className={`absolute z-10 top-full left-0 right-0 bg-white border border-gray-200 rounded-md mt-1 shadow-lg ${
                    pickupValue ? "block" : "hidden"
                  }`}
                >
                  {optionsToSearch.route_from.map((pickup, index) => {
                    switch (wordMatches(pickupValue, pickup.route_from)) {
                      case true:
                        return (
                          <li
                            key={index}
                            className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                            onClick={() => {
                              setPickupValue(pickup.route_from);
                              setShowPickupSuggestions(false);
                            }}
                          >
                            {pickup.route_from}
                          </li>
                        );
                      default:
                        return null; // You might want to return something else or nothing if there's no match
                    }
                  })}
                </ul>
              )}
          </div>

          <div className="relative w-full h-12 px-4 py-2 bg-zinc-100 rounded-xl flex justify-between items-center">
            <input
              type="text"
              value={destinationValue}
              onChange={(e) => {
                handleSelectDestination(e);
              }}
              className="input-email h-full bg-zinc-100 text-stone-900 text-sm font-normal font-['Poppins'] leading-none outline-none"
              placeholder="Destination"
            />
            {showDestinationSuggestions &&
              optionsToSearch?.bus_stop?.length > 0 && (
                <ul
                  className={`absolute z-10 top-full left-0 right-0 bg-white border border-gray-200 rounded-md mt-1 shadow-lg ${
                    destinationValue ? "block" : "hidden"
                  }`}
                >
                  {optionsToSearch.bus_stop.map((destination, index) => {
                    switch (
                      wordMatches(destinationValue, destination.bus_stop)
                    ) {
                      case true:
                        return (
                          <li
                            key={index}
                            className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                            onClick={() => {
                              setDestinationValue(destination.bus_stop);
                              setShowDestinationSuggestions(false);
                            }}
                          >
                            {destination.bus_stop}
                          </li>
                        );
                      default:
                        return null; // You might want to return something else or nothing if there's no match
                    }
                  })}
                </ul>
              )}
          </div>
        </div>

        <div className="flex w-full flex-col gap-4 justify-center mb-[1rem]">
          <p className="text-stone-900 text-sm font-normal font-['Poppins'] leading-none">
            Ride Preference
          </p>
          <div className="carousel">
            {optionsToSearch?.vehicle_types?.length > 0 && optionsToSearch?.vehicle_types?.find(vehicle => vehicle.available) ? (
              <Swiper
                spaceBetween={1}
                slidesPerView={3}
                // onSlideChange={}
                // onSwiper={(swiper) => console.log(swiper)}
                breakpoints={{
                  320: {
                    slidesPerView: 3,
                    spaceBetween: 1,
                  },
                  412: {
                    slidesPerView: 3,
                    spaceBetween: 5,
                  },
                }}
              >
                {optionsToSearch?.vehicle_types[0].available && (
                  <SwiperSlide>
                    <div
                      onClick={() => {
                        handleClick(0);
                      }}
                      className={isClickedRides[0] ? "clicked" : "unclicked"}
                    >
                      <img
                        className="w-[95px] h-[95px] left-[-1px] top-[-7px] absolute"
                        src={Car}
                      />
                      <div className="left-[15px] top-[11px] absolute text-stone-900 text-[9.26px] font-bold font-['Poppins'] leading-none">
                        Car
                      </div>
                    </div>
                  </SwiperSlide>
                )}
                {optionsToSearch?.vehicle_types[1].available && (
                  <SwiperSlide>
                    <div
                      onClick={() => {
                        handleClick(1);
                      }}
                      className={isClickedRides[1] ? "clicked" : "unclicked"}
                    >
                      <img
                        className="w-[95px] h-[95px] left-[-1px] top-[-7px] absolute"
                        src={Bus}
                      />
                      <div className="left-[15px] top-[11px] absolute text-stone-900 text-[9.26px] font-bold font-['Poppins'] leading-none">
                        Bus
                      </div>
                    </div>
                  </SwiperSlide>
                )}
                {optionsToSearch?.vehicle_types[2].available && (
                  <SwiperSlide>
                    <div
                      onClick={() => {
                        handleClick(2);
                      }}
                      className={isClickedRides[2] ? "clicked" : "unclicked"}
                    >
                      <img
                        className="w-[95px] h-[95px] left-[-1px] top-[-7px] absolute"
                        src={Rickshaw}
                      />
                      <div className="left-[15px] top-[11px] absolute text-stone-900 text-[9.26px] font-bold font-['Poppins'] leading-none">
                        Rickshaw
                      </div>
                    </div>
                  </SwiperSlide>
                )}

                {optionsToSearch?.vehicle_types[3].available && (
                  <SwiperSlide>
                    <div
                      onClick={() => {
                        handleClick(3);
                      }}
                      className={isClickedRides[3] ? "clicked" : "unclicked"}
                    >
                      <img
                        className="w-[95px] h-[95px] left-[-1px] top-[-7px] absolute"
                        src={Bike}
                      />
                      <div className="left-[15px] top-[11px] absolute text-stone-900 text-[9.26px] font-bold font-['Poppins'] leading-none">
                        Bike
                      </div>
                    </div>
                  </SwiperSlide>
                )}
              </Swiper>
            ) : (
              <p className="poppins h-6 font-medium xxsm:text-[16px] text-[20px] leading-6 text-gray-400 text-center">
                No rides.
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-4 relative">
          <p className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
            Price Range
          </p>

          <div
            onClick={handleSelectPrice}
            className="w-full mx-auto cursor-pointer h-12 px-4 py-2 bg-zinc-100 rounded-xl flex justify-between items-center"
          >
            <p
              className={`text-black ${
                !selectedPriceRange && "text-opacity-50"
              }`}
            >
              {selectedPriceRange ? selectedPriceRange : "Select price range"}
            </p>
            <img
              className={`${isPriceRangeClicked && "transform rotate-180"}`}
              src={arrowDown}
              alt=""
            />
          </div>
          {isPriceRangeClicked && (
            <div className="absolute poppins top-[5.5rem] left-0 z-50 text-black text-opacity-70 p-4 h-[200px] text-lg text-left flex flex-col gap-4 w-full rounded-lg overflow-y-auto bg-zinc-100">
              {fixedPriceRanges.map((priceRange, index) => (
                <p
                  className="cursor-pointer"
                  onClick={() => handleSelectedPrice(index)}
                  key={index}
                >
                  {priceRange}
                </p>
              ))}
            </div>
          )}
        </div>

        <div className="w-full mx-auto justify-center items-start gap-2 mt-8 flex">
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
