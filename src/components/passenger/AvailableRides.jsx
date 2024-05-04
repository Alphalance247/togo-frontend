import Star from '../../../assets/star.svg';
import Avatar2 from '../../../assets/Ellipse 2.png';
import Contact from '../../../assets/profile-2user.svg';
import Dot from '../../../assets/Ellipse 3.svg';
import Cars from '../../../assets/Motor-car.png';
import AvatarMan from '../../../assets/Ellipse 2.png';
import Car from '../../../assets/smallcar.png';
import { useSelector } from 'react-redux';
import NavigateBack from '../common/NavigateBack';
import { Link, useNavigate } from 'react-router-dom';
// import SelectedRide from './SelectedRide';

const AvailableRides = () => {
  const trips = useSelector((state) => state.trips);
  console.log(trips) 
  return (
    <>
      {trips.length > 0 ? (
        <div className="max-w-[390px] w-[90%] mx-auto">
          <NavigateBack
            currentRoute=""
            previousRoute={'home'}
            currentRouteWidth="46px"
          />
          {trips.map((trip) => (
            <Link
              to={`/passenger/available_rides/${trip.id}`}
              key={trip.id}
              className="flex justify-center items-center mt-[1rem] overflow-y-auto"
            >
              <div className="w-full h-[6rem] flex justify-between items-center px-3 xs:px-1">
                <div>
                  <img
                    className="w-12 h-12 rounded-full"
                    src={trip.rider.user_picture}
                  />
                </div>

                <div className="flex flex-col justify-center items-start gap-3 ">
                  <div className="flex flex-col justify-between items-start gap-2">
                    <div className="flex items-center justify-between w-[5rem] ">
                      <h2 className="text-stone-900 text-[11.11px] font-semibold font-['Poppins'] leading-none">
                        {trip.rider.first_name}
                      </h2>
                      <div className="flex justify-center items-center gap-[5px]">
                        <img className="w-3 h-3 mt-[-2px]" src={Star} alt="" />
                        <p className="text-stone-900 text-[11.11px] font-normal font-['Poppins'] leading-none">
                          {trip.rider.rider_rating}
                        </p>
                      </div>
                    </div>
                    <div className="flex w-[8rem] justify-between items-center xs:w-[6rem]">
                      <p className="p-1 bg-yellow-100 rounded-[5px] text-stone-900 text-[9.26px] font-semibold font-['Poppins'] leading-none xs:text-[8px]">
                        {trip.vehicle.plate_no}
                      </p>
                      <p className="text-neutral-400 text-[7.72px] font-normal font-['Poppins'] leading-none">
                        {trip.vehicle.brand}
                      </p>
                    </div>
                  </div>

                  <div className="w-[8rem] flex justify-between items-center">
                    <div className="flex items-center justify-between gap-2">
                      <img className="w-3 h-3" src={Contact} alt="" />
                      <h1 className="text-neutral-400 text-[7.72px] font-normal font-['Poppins'] leading-none">
                        {trip.seats_available} Seats Available
                      </h1>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <img className="w-1 h-1" src={Dot} alt="" />
                      <p className="text-neutral-400 text-[7.72px] font-normal font-['Poppins'] leading-none">
                        {trip.rider_route.trip_duration} away
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h1 className="text-neutral-900 text-[11.11px] font-semibold font-['Poppins'] leading-none">
                    N {trip.rider_route.rider_price}
                  </h1>
                  <img
                    className="w-[57px] h-12 rounded-[5px] object-center"
                    src={trip.vehicle.car_pic}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="max-w-[390px] w-full mx-auto">
          <div className="flex justify-center items-center h-screen">
            <p className='className="poppins w-full max-w-[390px] absolute top-1/2 h-6 font-medium xxsm:text-[16px] text-[20px] leading-6 text-gray-400 text-center"'>
              There are currently no riders Available
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default AvailableRides;
