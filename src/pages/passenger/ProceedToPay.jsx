import riderPic from "../../../assets/message-profile-pic-3.png";
import profilePic1 from "../../../assets/message-profile-pic-1.png";
import profilePic2 from "../../../assets/message-profile-pic-2.png";
import profilePic4 from "../../../assets/message-profile-pic-4.png";
import star from "../../../assets/star.png";
import Car from "../../../assets/Motor-car.png";
import bulletCircle from "../../../assets/dark-circle.png";
import directionArrows from "../../../assets/arrow-up-and-down.png";
import { useEffect, useState } from "react";
import { cancelOrder, getTrip } from "../../services/passenger";
import { useDispatch, useSelector } from "react-redux";
import { toggleLoader } from "../../reducers/loaderReducer";
import { Link, useNavigate, useParams } from "react-router-dom";
import { newNotification } from "@/reducers/notificationReducer";

const ProceedToPay = () => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.user.token);
  const { tripId } = useParams();
  const [trip, setTrip] = useState({});
  const [price, setPrice] = useState("");
  const [orderId, setOrderId] = useState("");
  const navigate = useNavigate()

  useEffect(() => {
    const retrieveTrip = async () => {
      try {
        dispatch(toggleLoader(true));
        const response = await getTrip(token, tripId);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          setTrip(response.data);
          setPrice(response.data.user_order.rider_price);

          const tripTransactionInfo = {
            tripPrice: response.data.user_order.rider_price,
            tripId,
            orderId: response.data.user_order.id
          };
          localStorage.setItem(
            "tripTransactionInfo",
            JSON.stringify(tripTransactionInfo)
          );
          setOrderId(response.data.user_order.id)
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
    retrieveTrip();
  }, [dispatch, token]);

   const handleCancel = async () => {
    dispatch(toggleLoader(true));
    try {
      const response = await cancelOrder(token, orderId);
      if (response.status === 200) {
        dispatch(
          newNotification({
            message: "Order cancelled successfully",
            type: "success",
          })
        );
        localStorage.removeItem("tripTransactionInfo");
        navigate("/passenger/home");
      }
    } catch (error) {
      console.error(error);
      dispatch(
        newNotification({
          message: "Failed to cancel order",
          extraMessage: "Please try again or contact support",
          type: "error",
        })
      );
    } finally {
      dispatch(toggleLoader(false));
    }
  };


  return (
    <div className="max-w-[640px] poppins w-full mx-auto bg-black h-screen overflow-x-hidden overflow-y-hidden">
      <div className="w-[90%] flex">
        <div className="flex gap-4 pt-12 pl-4">
          <img
            src={trip?.rider?.user_picture}
            className="w-12 h-12 rounded-full object-cover object-center"
            alt=""
          />
          <div className="flex flex-col justify-between">
            <p className="text-white font-semibold w-fit text-[15.33px]">
              {trip?.rider?.first_name} {trip?.rider?.last_name}
            </p>
            <div className="flex gap-1 w-10 h-4">
              <img src={star} className="" alt="" />
              <p className="text-white text-[13.11px]">
                {trip?.rider?.rider_rating || "0.0"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[600px] w-full bg-white mt-[80px] p-0 relative rounded-tr-[1.5rem] rounded-tl-[1.5rem] z-10 shadow-2xl">
        <img
          src={trip?.vehicle?.car_pic}
          alt="The rider's car"
          className="w-[95px] h-[95px] rounded-xl absolute left-[254px] -top-12"
        />
        <div className="flex flex-col gap-8 px-4 pt-4">
          <div className=" flex flex-col gap-8 w-full">
            <div className="flex flex-col w-[240px]">
              <p className="font-bold text-[19.2px] poppins">N {price}</p>
              <div className="flex gap-2 items-center">
                <p className="text-[13.33px] text-[#1D1E1D]">
                  {trip?.vehicle?.brand}
                </p>
                <p className="w-fit h-6 rounded-md p-1 flex items-start gap-2 bg-[#F8F1BA] text-[11.11px] text-[#1D1E1D] font-semibold">
                  {trip?.vehicle?.plate_no}
                </p>
              </div>
            </div>

            <div className="flex items-center ">
              <div className="w-[88px] pl-4 flex">
                {trip?.other_user_orders?.map((order) => (
                  <img
                    key={order.id}
                    src={order.passenger.user_picture}
                    className="w-8 h-8 rounded-full object-cover object-center -ml-4"
                    alt=""
                  />
                ))}
              </div>
              <p className="poppins text-[11.5px] ">
                You and {trip?.seats_taken - 1} other passengers
              </p>
            </div>

            <div className="bg-[#f3f3f3] rounded-[20px] py-[14px] px-[24px] flex justify-between items-center h-[112px] w-full">
              <div className="flex flex-col gap-8">
                <div className="flex gap-2 items-center">
                  <img className="w-3 h-3" src={bulletCircle} />
                  <p className="text-[14.33px]">
                    {trip?.user_order?.route_from}
                  </p>
                </div>

                <div className="flex gap-2 items-center">
                  <img className="w-3 h-3" src={bulletCircle} />
                  <p className="text-[14.33px]">{trip?.user_order?.route_to}</p>
                </div>
              </div>

              <img className="w-10 h-10" src={directionArrows} alt="" />
            </div>
          </div>

          <Link
            to={`/passenger/payment/${tripId}?price=${price}`}
            className="w-full poppins mt-8 rounded-[10px] py-3 h-12 bg-[#1d1e1d] text-white mx-auto flex items-center justify-center"
          >
            Proceed to pay
          </Link>

          <button
          onClick={handleCancel}
          className="w-full -mt-4 mx-auto px-4 py-3 border border-stone-900 rounded-[10px] text-stone-900 hover:border-red-400 text-base font-medium font-['Poppins'] leading-normal hover:bg-red-400 hover:text-white"
        >
          Cancel
        </button>
        </div>
      </div>
    </div>
  );
};

export default ProceedToPay;
