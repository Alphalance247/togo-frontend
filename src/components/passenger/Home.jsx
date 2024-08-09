import { CiSearch } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
// import UserImg from '../../../assets/Ellipse 1.png';
import UserCar from "../../../assets/usercar.png";
import Dot from "../../../assets/Ellipse 25.svg";
import Avatar from "../../../assets/Frame 260.png";
import telephoneIcon from "../../../assets/telephone-accept-call-icon.png";
import notificationMessageIcon from "../../../assets/notification-message-icon.png";
import NavBar from "./NavBar";
import RideHistory from "./RideHistory";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { searchWhereTo } from "../../services/passenger";
import { searchOptions } from "../../services/passenger";
import { Link, useNavigate } from "react-router-dom";
import { addTrips } from "../../reducers/tripsReducer";
import { wordMatches } from "../../utils";
// import { toggleLoader } from '../../reducers/loaderReducer';

const Home = () => {
  const { token, user } = useSelector((state) => state.user);
  const profilePic = user?.user_picture;
  const firstName = user?.first_name;
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const trips = useSelector((state) => state.trips);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const getMatchingStringFromTrip = (trip, query) => {
    if (wordMatches(query, trip.rider_route.bus_stop)) {
      return trip.rider_route.bus_stop;
    }

    if (wordMatches(query, trip.rider_route.route_to)) {
      return trip.rider_route.route_to;
    }

    for (let i = 0; i < trip.rider_route.landmarks.length; i++) {
      const landmark = trip.rider_route.landmarks[i];
      if (wordMatches(query, landmark.route_to)) {
        return landmark.route_to;
      }
    }

    return null;
  };

  const handleInputChange = async (e) => {
    try {
      setShowSuggestions(true);
      setQuery(e.target.value);
      const response = await searchWhereTo(token, e.target.value);
      if (response.status === 200) {
        dispatch(addTrips(response.data.trips));
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setShowSuggestions(false);
    }
  };

  return (
    <>
      <div className="max-w-[390px] w-[90%] mx-auto p-0">
        <div className="flex justify-center items-center">
          <div className="w-full flex justify-between items-center mt-[2rem] mb-[1.5rem]">
            <div className="font-['Poppins'] flex flex-col gap-2">
              <h3 className="font-bold text-[20px] leading-6 text-[#121212] w-fit h-6 ">
                Hi {firstName}
              </h3>
              <p className="w-[115px] h-4 text-[13.11px] leading-4 text-black ">
                Welcome aboard
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#e8e9e8] overflow-hidden">
              <img
                className="w-full h-full rounded-full object-cover object-center"
                src={profilePic}
                alt=""
              />
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center">
          <div className="w-full h-14 px-4 py-2 bg-zinc-100 rounded-xl flex justify-between items-center relative">
            <CiSearch size={24} />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                // handleChange(e);
                handleInputChange(e);
              }}
              className="input-email h-full w-[80%] bg-zinc-100 text-stone-900 text-base font-normal font-['Poppins'] leading-none outline-none"
              placeholder="Where to"
            />
            {showSuggestions && query && trips.length > 0 && (
              <ul className="absolute z-10 top-full left-0 right-0 bg-white border border-gray-200 rounded-md mt-1 py-1 shadow-lg">
                {trips.map((trip, index) => (
                  <li
                    key={index}
                    className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                    onClick={() => {
                      setShowSuggestions(false);
                      navigate("/passenger/available_rides");
                    }}
                  >
                    {getMatchingStringFromTrip(trip, query)}
                  </li>
                ))}
              </ul>
            )}

            <CiLocationOn size={24} className="-mt-1" />
          </div>
        </div>

        <div className="flex justify-center items-center mt-[1.5rem]">
          <Link
            to="/passenger/order"
            className="vector w-full h-48 relative bg-[#F8F1BA] rounded-[30px]"
          >
            <img className="top-0  absolute" src={UserCar} />
            <h3 className="left-[174px] top-[37px] absolute text-lg text-stone-900 font-bold font-['Poppins'] leading-6 xs:text-[0.8rem]">
              Schedule Trip
            </h3>
          </Link>
        </div>

        <div className="flex flex-row-revere justify-center items-center gap-3 mt-4">
          <div className="map w-[50%] ns:w-[180px] h-36 rounded-[20px] bg-[#E8E9E8] relative">
            <p className=" h-[32px] absolute top-[48px] xs:left-[14px] left-[23px] xs:text-[11.11px] text-[11.8px] leading-4 text-[#525252] ">
              Travelled Distance
            </p>
            <p className=" text-wrap absolute top-[68px] xs:left-[14px] left-[23px] font-bold xs:text-[20px] text-[23.04px] leading-8 text-black">
              {0} KM
            </p>
          </div>
          <div className="w-[50%] h-36  flex flex-col justify-center items-center  bg-black rounded-[20px]">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }} // Scale animation
              transition={{ duration: 0.6, repeat: Infinity }} // Animation duration and loop
            >
              <div className="border-[#E8E9E8] border-[1px] border-opacity-20 flex justify-center items-center w-20 h-20 rounded-full">
                <div className="border-[#E8E9E8] border-[1px] border-opacity-50 flex justify-center items-center w-16 h-16 rounded-full">
                  <div className="border-[#E8E9E8] border-[1px] border-opacity-80 flex justify-center items-center w-12 h-12 rounded-full">
                    <img
                      className="w-10 h-10 rounded-full object-cover object-center"
                      src={profilePic}
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </motion.div>
            <p className="text-center text-white font-semibold text-[11.11px] font-['Poppins'] leading-none mt-[1rem]">
              Nearby Search
            </p>
          </div>
        </div>
        <Link to={"/passenger/inbox"}>
          <div className="inbox w-full h-[104px] rounded-[20px] bg-[#E8E9E8] relative mt-6 -z-0">
            <p className="w-[99px] h-6 absolute top-[56px] left-[25px] font-semibold leading-6 text-black">
              Inbox/Calls
            </p>
            <div className="w-[71px] h-[69px] absolute top-[52px] right-[39px]">
              <img src={telephoneIcon} alt="" />
            </div>
            <div className="w-[89px] h-[107px] absolute top-[10px] right-[17px] -z-10 ">
              <img src={notificationMessageIcon} alt="" />
            </div>
          </div>
        </Link>

        <div className="w-full">
          <RideHistory />
        </div>

        <div className="w-full mb-24">
          <NavBar currentRoute={"home"} />
        </div>
      </div>
    </>
  );
};

export default Home;
