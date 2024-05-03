import NavigateBack from '../common/NavigateBack';
import Avatar2 from '../../../assets/Ellipse 2.png';
import Star from '../../../assets/star2.svg';
import Car from '../../../assets/Motor-car.png';
import blackCheckBox from '../../../assets/black-checkbox.png';
import lightCheckBox from '../../../assets/light-checkbox.png';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

const RideAvability = () => {
  const trips = useSelector((state) => state.trips);
  const { userId } = useParams();

  const selectedRider = trips.find((trip) => trip.id === Number(userId));
  // const length = selectedRider.rider_route.landmarks.length;
  // let landmarks = selectedRider?.rider_route?.landmarks;
  const [landmarks, setLandmarks] = useState([]);
  const [isClicked, setIsClicked] = useState([]);
  const [landmarkId, setLandmarkId] = useState('');


  useEffect( () => {
    setLandmarks([{route_to: selectedRider.rider_route.route_to, rider_price: selectedRider.rider_route.rider_price, id: null}, ...(selectedRider?.rider_route?.landmarks)]);
    setIsClicked(Array(landmarks?.length + 1).fill(false))
  }, [])

  const handleClick = (id) => {
    console.log(id);
    const updated = isClicked.map((isClick, index) => {
      if (index === id) {
        return !isClick;
      } else {
        return isClick;
      }
    });
    setIsClicked(updated);
  };

  const handleConfirmOrder = async (e) => {
    try {
      const formData = new FormData();
      formData.append('trip_id', selectedRider.rider.id);
      formData.append('landmark_id', landmarkId);
    } catch (error) {
      console.log(error);
    }
  };

  

  return (
    <>
      <div className="bg-black h-screen mx-auto  max-w-[390px]">
        <NavigateBack
          currentRoute=""
          previousRoute={'order'}
          currentRouteWidth="46px"
        />
        <div className="mt-[2rem] mb-[3rem] ml-6 gap-4 flex items-center">
          <img className="w-12 h-12 rounded-full" src={Avatar2} />
          <div className="flex flex-col gap-2 items-start justify-start">
            <h2 className="text-white text-[11.11px] font-semibold font-['Poppins'] leading-none">
              {selectedRider?.rider.first_name} {selectedRider.rider.last_name}
            </h2>
            <div className="flex justify-start items-center gap-[5px]">
              <img className="w-3 h-3 mt-[-2px]" src={Star} alt="" />
              <p className="text-white text-[11.11px] font-normal font-['Poppins'] leading-none">
                {selectedRider.rider.rider_rating}
              </p>
            </div>
          </div>
        </div>

        <div className="h-[80%] bg-white relative rounded-tr-[1.5rem] rounded-tl-[1.5rem] z-10">
          <div className="absolute top-[-5rem] right-[1rem] ">
            <img
              className="w-[9rem]"
              src={selectedRider.vehicle.car_pic}
              alt=""
            />
          </div>

          <div className="pt-[2rem] pl-[1.5rem] flex flex-col gap-1">
            <h1 className="font-[700] text-[19px] font-['Poppins'] leading-normal">
              N{selectedRider.rider_route.rider_price}
            </h1>
            <div className="flex gap-3 items-center">
              <p className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                {selectedRider.vehicle.brand}
              </p>
              <p className="p-1 bg-yellow-100 rounded-[5px] text-stone-900 text-[10px] font-bold font-['Poppins'] leading-none">
                {selectedRider.vehicle.plate_no}
              </p>
            </div>
          </div>
          <div className="flex gap-3 ml-[2.2rem] mt-[1.2rem] items-center">
            <div className="flex gap-[-3rem] items-center">
              <img
                className="w-[2rem] h-[2rem] -ml-3 rounded-full"
                src={Avatar2}
              />
              <img
                className="w-[2rem] h-[2rem] -ml-3 rounded-full"
                src={Avatar2}
              />
              <img
                className="w-[2rem] h-[2rem] -ml-3 rounded-full"
                src={Avatar2}
              />
            </div>
            <p className="text-neutral-900 text-[8px] font-normal font-['Poppins'] leading-none">
              You and {selectedRider.seats_taken} other passengers
            </p>
          </div>
          <div className="w-[90%] max-w-[390px] mx-auto flex flex-col justify-center items-center">
            <div className="w-full p-3 rounded-[30px] rounded-b-[10px] bg-white">
              
              {landmarks.map((landmark, index) => {
                return (
                  <div
                    key={index}
                    className="mt-[33px] flex flex-col justify-between"
                  >
                    <div className="h-10 w-full rounded-[10px] p-3 bg-[#f3f3f3] flex justify-between">
                      <div className="flex gap-2 items-center justify-center">
                        <img
                          onClick={() => {
                            handleClick(index);
                            setLandmarkId(index);
                          }}
                          src={isClicked[index] ? blackCheckBox : lightCheckBox}
                          alt="Checkbox"
                        />
                        <p className="w-fit poppins leading-4 text-[13.33px] text-[#1d1e1d]">
                          {landmark.route_to}
                        </p>
                      </div>
                      <p className="w-fit poppins leading-4 text-[13.33px] text-[#1d1e1d]">
                        {landmark.rider_price}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
            <button className="w-full mx-auto mt-[1rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal">
              Confirm Order
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
export default RideAvability;
