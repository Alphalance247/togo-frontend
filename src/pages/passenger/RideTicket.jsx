import riderPic from "../../../assets/message-profile-pic-3.png";
import Car from "../../../assets/Motor-car.png";
import bulletCircle from "../../../assets/dark-circle.png";
import directionArrows from "../../../assets/arrow-up-and-down.png";
import message from "../../../assets/messageIconImg.png";
import call from "../../../assets/callIconImg.png";
import calendarIcon from "../../../assets/calendarOutlineIcon.png";
import { Link } from "react-router-dom";
import fromHereToThere from "../../../assets/from-here-to-there.png";
import discountIcon from "../../../assets/rider-discount-circle.png";
import Money from "../../../assets/money.svg";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleLoader } from "../../reducers/loaderReducer";
import { getRideTicket } from "../../services/passenger";
// import Ticket from "./Ticket";
import { format, parseISO } from "date-fns";
import NavigateBack from "../../components/NavigateBack";
import { newNotification } from "../../reducers/notificationReducer";

const RideTicket = () => {
  const { ref } = useParams();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.user);
  const [ticket, setTicket] = useState(null);
  const [orderDate, setOrderDate] = useState(null);

  const formatDate = (isoDateString) => {
    const date = parseISO(isoDateString);
    return format(date, "EEEE do MMMM, yyyy");
  };

  const initializeRiderChatToLocalStorage = (data) => {
    // Retrieve existing rider chat data from local storage
    const existingRiderChat =
      JSON.parse(localStorage.getItem("riderChatData")) || {};

    // Extract necessary data from the provided rider object
    const riderId = data.rider.id;
    const name = `${data.rider.first_name} ${data.rider.last_name}`;
    const phoneNo = data.rider.phone_no;
    const plateNo = data.vehicle.plate_no;
    const vehicleBrand = data.vehicle.brand;

    // Initialize the rider chat object with the extracted data
    const updatedRiderChat = {
      ...existingRiderChat,
      [riderId]: {
        riderInfo: {
          name,
          phoneNo,
          plateNo,
          vehicleBrand,
        },
      },
    };

    // Set the updated rider chat object to local storage
    localStorage.setItem("riderChatData", JSON.stringify(updatedRiderChat));
  };

  useEffect(() => {
    const fetchTicket = async () => {
      dispatch(toggleLoader(true));
      try {
        const response = await getRideTicket(token, ref);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          console.log(response.data);
          setTicket(response.data);
          initializeRiderChatToLocalStorage(response.data);

          const formattedDate = formatDate(
            response.data.user_order.order_datetime
          );
          setOrderDate(formattedDate);
        }
      } catch (error) {
        dispatch(toggleLoader(false));
        console.error(error);
      }
    };

    fetchTicket();
  }, []);

  const handleClickWhenRideCompleted = () => {
    dispatch(
      newNotification({
        message: "Ride has been completed",
        extraMessage: "Kindly send report for any issues",
        type: "error",
      })
    );
  };
  return (
    <div className="max-w-[640px] poppins w-full mx-auto bg-black h-screen overflow-x-hidden overflow-y-hidden">
      <div className="w-full mt-4 text-white">
        <NavigateBack currentRoute="Ride Ticket" previousRoute={`home`} />
      </div>
      <div className="w-full flex">
        <div className="w-full flex gap-4 justify-between items-center pt-12 px-4">
          <div className="flex gap-4 items-center">
            <img
              src={ticket?.rider.user_picture}
              className="w-12 h-12 object-cover object-center rounded-full"
              alt=""
            />
            <div className="flex flex-col gap-1">
              <p className="text-white font-semibold text-[11.63px] text-wrap break-words w-[20ch]">
                {ticket?.rider.first_name} {ticket?.rider.last_name}
              </p>
              <div className="flex gap-2 h-4 items-center">
                <p className="text-[13.33px] text-white">
                  {ticket?.vehicle.brand}
                </p>
                <p className="w-fit h-6 rounded-md p-1 flex justify-center items-center gap-2 bg-[#F8F1BA] text-[10.11px] text-[#1D1E1D] font-semibold">
                  {ticket?.vehicle.plate_no}
                </p>
              </div>
            </div>
          </div>

          {ticket?.user_order.rider_order_status !== "Completed" ? (
            <div className="flex gap-2 items-start ml-4">
              <Link
                to={`/passenger/inbox/message/?pay_ref=${ref}&rider_id=${ticket?.rider.id}`}
              >
                <img src={message} className="w-10 h-10" alt="" />
              </Link>
              <a href={`tel:${ticket?.rider.phone_no}`}>
                <img src={call} className="w-10 h-10" alt="" />
              </a>
            </div>
          ) : (
            <div className="flex gap-2 items-start ml-4">
              <div onClick={handleClickWhenRideCompleted}>
                <img src={message} className="w-10 h-10" alt="" />
              </div>
              <img
                onClick={handleClickWhenRideCompleted}
                src={call}
                className="w-10 h-10"
                alt=""
              />
            </div>
          )}
        </div>
      </div>

      <div className="h-[600px] w-full bg-white mt-[80px] p-0 rounded-t-[30px] relative">
        <img
          src={ticket?.vehicle.car_pic}
          alt="The rider's car"
          className="w-[95px] h-[95px] rounded-xl absolute right-4 xxsm:right-3 -top-10"
        />
        <div className="flex flex-col gap-8 px-4 pt-4">
          <div className=" flex flex-col gap-8 w-full">
            <div className="flex flex-col gap-8 w-[240px]">
              <div className="flex gap-2 items-center">
                <img src={calendarIcon} className="w-4 h-4" alt="" />
                <p className="text-[11.33px] poppins font-thin">{orderDate}</p>
              </div>

              <div className="h-12 flex gap-4">
                <img className="w-3" src={fromHereToThere} alt="" />
                <div className="w-fit h-12 flex flex-col gap-[150px]">
                  <div className="w-[75px] h-12 flex flex-col gap-6 ">
                    <p className="w-full h-4 poppins text-[13.11px] leading-3 text-[#1d1e1d]">
                      {ticket?.user_order.route_from}
                    </p>
                    <p className="w-full h-4 poppins text-[13.11px] leading-4 text-[#1d1e1d]">
                      {ticket?.user_order.route_to}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-[45px] pl-4 flex">
                <img
                  src={ticket?.user_order.passenger.user_picture}
                  className="w-8 h-8 rounded-full -ml-4 object-cover object-center"
                  alt=""
                />
              </div>
              <p className="poppins text-[11.5px]">
                You and {ticket?.seats_taken} other passengers
              </p>
            </div>

            <div className="bg-[#f3f3f3] rounded-[20px] py-[10px] px-[24px] flex justify-between items-center h-[112px] w-full">
              <div className="flex flex-col gap-8">
                <div className="flex gap-2 items-center">
                  <img className="w-5 h-5" src={Money} />
                  <p className="text-[15px]">Cash</p>
                </div>

                <div className="flex gap-2 items-center">
                  <img className="w-5 h-5" src={discountIcon} />
                  <p className="text-[15px]">Discount</p>
                </div>
              </div>

              <div className="flex flex-col gap-8 items-end text-[#121212] text-[19px] font-bold leading-6 poppins">
                <p className="">N {ticket?.user_order.rider_price}</p>
                <p>-</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div
              className={`bg-sky-100 text-sky-500 w-16 h-16 rounded-full flex items-center justify-center`}
            >
              <Bell className="h-4 w-4 animate-ping" />
            </div>
            <p className="text-[13.75px] font-medium">
              Passengers should ensure to always confirm their ride status from
              driver during & after rides.
            </p>
          </div>

          {/* <button className="w-full poppins mt-8 rounded-[10px] py-3 h-12 bg-[#1d1e1d] text-white mx-auto">
            Share Receipt
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default RideTicket;
