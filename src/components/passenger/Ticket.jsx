import NavBar from "./NavBar";
import EmptyPage from "../common/EmptyPage";
import Line from "../../../assets/line_with_motor.png";
import { useEffect, useState } from "react";
import { getTickets } from "../../services/passenger";
import { useDispatch, useSelector } from "react-redux";
import { toggleLoader } from "../../reducers/loaderReducer";
import { newNotification } from "../../reducers/notificationReducer";
import { Link } from "react-router-dom";

const Ticket = () => {
  const [tickets, setTickets] = useState([]);
  const { token } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchTickets = async () => {
      dispatch(toggleLoader(true));
      try {
        const response = await getTickets(token);
        if (response.status === 200) {
          setTickets(response.data);
        }
      } catch (error) {
        dispatch(
          newNotification({
            message: "Something went wrong!",
            extraMessage: "Please try again or send report",
            type: "error",
          })
        );
      } finally {
        dispatch(toggleLoader(false));
      }
    };

    fetchTickets();
  }, [token, dispatch]);

  const convertTime = (timeString) => {
    if (!timeString) return "Null";
    const [hour, minute] = timeString.split(":").map(Number);
    const period = hour >= 12 ? "PM" : "AM";
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minute.toString().padStart(2, "0")} ${period}`;
  };

  const calculateDuration = (start, end) => {
    if (!start || !end) return "Null";
    const [startHour, startMinute] = start.split(":").map(Number);
    const [endHour, endMinute] = end.split(":").map(Number);

    const startDate = new Date(0, 0, 0, startHour, startMinute);
    const endDate = new Date(0, 0, 0, endHour, endMinute);
    const diff = endDate - startDate;

    const hours = Math.floor(diff / 1000 / 60 / 60);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    return `${hours}hr ${minutes}mins`;
  };

  return (
    <div className="w-[90%] max-w-[390px] mx-auto">
      <div className="w-full mt-[2rem] mb-[1rem] text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal">
        Tickets
      </div>
      {tickets.length > 0 ? (
        <div className="w-full mt-4 flex flex-col gap-4">
          {tickets.map(
            (ticket) =>
              ticket.user_order.has_paid && (
                <Link
                  to={`/passenger/ride_ticket/${ticket.user_order.reference}`}
                  key={ticket.id}
                  className="flex flex-col w-full rounded-[10px] h-[130px] p-4 gap-5 bg-[#F3F3F3]"
                >
                  <div className="w-full flex h-6 justify-between items-center">
                    <div className="flex items-center w-[94px] h-6 gap-4">
                      <p className="poppins font-bold text-[13.33px] leading-4 text-[#1d1e1d]">
                        {ticket.vehicle.type}
                      </p>
                      <div className="bg-[#f8f18a] w-[53px] h-6 rounded-[5px] p-1 flex justify-center items-center">
                        <p className="poppins font-bold text-[9.26px] text-[#1d1e1d]">
                          {ticket.vehicle.plate_no}
                        </p>
                      </div>
                    </div>
                    <p className="poppins font-bold leading-4 text-[13.33px] text-[#121212]">
                      N {ticket.user_order.rider_price}
                    </p>
                  </div>

                  <div className="flex justify-between items-center text-[#1d1e1e]">
                    <p className="poppins ssm:text-[9.33px] leading-4 text-[11.11px]">
                      {convertTime(ticket.user_order.pickup_time)}
                    </p>
                    <img src={Line} className="xxsm:w-[164px]" alt="" />
                    <p className="poppins ssm:text-[9.33px] leading-4 text-[11.11px]">
                      {convertTime(ticket.user_order.complete_time)}
                    </p>
                  </div>

                  <div className="flex justify-between items-center text-[#1d1e1e]">
                    <p className="poppins text-[13.33px] leading-4">
                      {ticket.user_order.route_from}
                    </p>
                    <p className="poppins text-[9.26px] leading-4 text-[#949494]">
                      {calculateDuration(
                        ticket.user_order.pickup_time,
                        ticket.user_order.complete_time
                      )}
                    </p>
                    <p className="poppins text-[13.33px] leading-4">
                      {ticket.user_order.bus_stop}
                    </p>
                  </div>
                </Link>
              )
          )}
        </div>
      ) : (
        <EmptyPage text={"No tickets available."} />
      )}

      <div className="w-full mb-24">
        <NavBar currentRoute={"ticket"} />
      </div>
    </div>
  );
};

export default Ticket;
