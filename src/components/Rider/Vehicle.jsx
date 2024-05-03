import NavigateBack from "./NavigateBack";
// import vehicleImg from "../../../assets/rider-vehicle.png";
import { useEffect, useState } from "react";
import { getVehicleDetails } from "../../services/rider";
import { useSelector, useDispatch } from "react-redux";
import { toggleLoader } from "../../reducers/loaderReducer";


const Vehicle = () => {
  const [vehicleDetails, setVehicleDetails] = useState(null);
  const vehicleImg = vehicleDetails?.car_pic
  const token = useSelector((state) => state.user.token);
  const dispatch = useDispatch()


  useEffect(() => {
    dispatch(toggleLoader(true));
    getVehicleDetails(token)
      .then((response) => {
        dispatch(toggleLoader(false));
        setVehicleDetails(response?.data);
      })
      .catch((error) => {
        dispatch(toggleLoader(false));
        console.log(error);
      });
  }, [token]);
  return (
    <div className="max-w-[390px] w-[90%] mx-auto pt-8 flex flex-col gap-4">
       
      <div className="w-full">
        <NavigateBack
          currentRoute="Vehicle"
          previousRoute={"settings"}
          currentRouteWidth=""
        />
      </div>

      <div className="flex flex-col">
        <img className="rounded-xl" src={vehicleImg} alt="" />
        <div className="w-full h-[344px] flex flex-col gap-2 pb-4">
          <p className="w-full poppins leading-4 text-[13.33px] mt-4 font-medium text-[#121212] ">
            Vehicle Details
          </p>
          <div className="w-full flex flex-col justify-between h-[320px] rounded-[20px] py-6 px-4 bg-[#f3f3f3]">
            <div className="w-full h-8 flex justify-between items-center">
              <p className="w-fit leading-4 poppins text-[11.11px] text-[#949494]">
                Vehicle
              </p>
              <p className="w-fit leading-4 poppins text-[13.33px] text-[#1d1e1d]">
                {vehicleDetails?.type}
              </p>
            </div>
            {/* Horizontal Line */}
            <div className="w-full border-b border-[#dddddd]"></div>

            <div className="w-full h-8 flex justify-between items-center">
              <p className="w-fit leading-4 poppins text-[11.11px] text-[#949494]">
                Brand
              </p>
              <p className="w-fit leading-4 poppins text-[13.33px] text-[#1d1e1d]">
                {vehicleDetails?.brand}
              </p>
            </div>
            {/* Horizontal Line */}
            <div className="w-full border-b border-[#dddddd]"></div>

            <div className="w-full h-8 flex justify-between items-center">
              <p className="w-fit leading-4 poppins text-[11.11px] text-[#949494]">
                Plate Number
              </p>
              <p className="w-fit leading-4 poppins text-[13.33px] text-[#1d1e1d]">
                {vehicleDetails?.plate_no}
              </p>
            </div>
            {/* Horizontal Line */}
            <div className="w-full border-b border-[#dddddd]"></div>

            {/* <div className="w-full h-8 flex justify-between items-center">
              <p className="w-fit leading-4 poppins text-[11.11px] text-[#949494]">
                {"Driver's License"}
              </p>
              <p className="w-fit leading-4 poppins text-[13.33px] text-[#1d1e1d]">
                123ndbyt6578f34
              </p>
            </div> */}
            {/* Horizontal Line */}
            {/* <div className="w-full border-b border-[#dddddd]"></div> */}

            <div className="w-full h-8 flex justify-between items-center">
              <p className="w-fit leading-4 poppins text-[11.11px] text-[#949494]">
                Seat Capacity
              </p>
              <p className="w-fit leading-4 poppins text-[13.33px] text-[#1d1e1d]">
                {vehicleDetails?.seat_cap}
              </p>
            </div>
            {/* Horizontal Line */}
            <div className="w-full border-b border-[#dddddd]"></div>

            {/* <div className="w-full h-8 flex justify-between items-center">
              <p className="w-fit leading-4 poppins text-[11.11px] text-[#949494]">
                Mileage
              </p>
              <p className="w-fit leading-4 poppins text-[13.33px] text-[#1d1e1d]">
                124567
              </p>
            </div> */}
            {/* Horizontal Line */}
            {/* <div className="w-full border-b border-[#dddddd]"></div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vehicle;
