import { CiSearch } from 'react-icons/ci';
import { CiLocationOn } from 'react-icons/ci';
// import UserImg from '../../../assets/Ellipse 1.png';
import UserCar from '../../../assets/usercar.png';
import Dot from '../../../assets/Ellipse 25.svg';
import Avatar from '../../../assets/Frame 260.png';
import NavBar from './NavBar';
import RideHistory from './RideHistory';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchWhereTo } from '../../services/passenger';
import { searchOptions } from '../../services/passenger';
import { Link, useNavigate } from 'react-router-dom';
import { addTrips } from '../../reducers/tripsReducer';
import { wordMatches } from '../../utils';
// import { toggleLoader } from '../../reducers/loaderReducer';

const Home = () => {
  const { token, user } = useSelector((state) => state.user);
  const profilePic = user?.user_picture;
  const firstName = user?.first_name;
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const trips = useSelector(state => state.trips)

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
      console.error('Error fetching data:', error);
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
            <CiSearch
              size={24}
            />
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
                      navigate('/passenger/available_rides')
                    }}
                  >
                    {getMatchingStringFromTrip(trip, query)}
                  </li>
                ))}
              </ul>
            )}

            <CiLocationOn size={24} className='-mt-1' />
          </div>
        </div>

        <div className="flex justify-center items-center mt-[1.5rem]">
          <Link
            to="/passenger/order"
            className="vector w-full h-48 relative bg-zinc-100 rounded-[30px]"
          >
            <img
              className="top-0  absolute"
              src={UserCar}
            />
            <h3 className="left-[174px] top-[37px] absolute text-lg text-stone-900 font-bold font-['Poppins'] leading-6 xs:text-[0.8rem]">
              Schedule Trip
            </h3>
          </Link>
        </div>

        <div className="flex justify-center items-center gap-3 mt-4">
          <div className="map w-[50%] h-36 relative bg-gray-200 rounded-[20px]">
            <div>
              <div className="flex flex-col justify-center items-start ml-[1rem] mt-[1.3rem]">
                <h1 className="text-center text-neutral-600 text-[11.11px] font-normal font-['Poppins'] leading-none">
                  Travelled Distance
                </h1>
                <p>
                  <span className="text-stone-900 text-xl font-bold font-['Poppins'] leading-normal">
                    25
                  </span>
                  <span className="text-stone-900 text-base font-normal font-['Poppins'] leading-normal">
                    km
                  </span>
                </p>
              </div>
            </div>
            <div>
              <img
                className="absolute bottom-[2rem] right-[2rem] rounded-[20px]"
                src={Dot}
                alt=""
              />
            </div>
          </div>
          <div className="w-[50%] h-36  flex flex-col justify-center items-center  bg-stone-900 rounded-[20px]">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }} // Scale animation
              transition={{ duration: 0.6, repeat: Infinity }} // Animation duration and loop
            >
              <img src={Avatar} alt="" />
            </motion.div>
            <p className="text-center text-white text-[11.11px] font-normal font-['Poppins'] leading-none mt-[1rem]">
              Nearby Search
            </p>
          </div>
        </div>

        {/* <div className='w-full'>
          <RideHistory />
        </div> */}

        <div className="w-full mb-24">
          <NavBar currentRoute={'home'} />
        </div>
      </div>
    </>
  );
};

export default Home;
