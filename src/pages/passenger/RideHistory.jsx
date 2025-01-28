import EmptyPage from "../../components/EmptyPage";
import AvatarMan from "../../../assets/Ellipse2.png";
import Car from "../../../assets/smallcar.png";
import { useSelector, useDispatch } from "react-redux";
import { toggleLoader } from "../../reducers/loaderReducer";
import { useEffect, useState } from "react";
import { newNotification } from "../../reducers/notificationReducer";
import { getTickets } from "../../services/passenger";
import { Link } from "react-router-dom";

const RideHistory = () => {
  const [lastTicket, setLastTicket] = useState(null);
  const { token } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchTickets = async () => {
      // dispatch(toggleLoader(true));
      try {
        const response = await getTickets(token);
        if (response.status === 200) {
          const ticketsLength = response.data.length;
          if (ticketsLength > 0) {
            const theLastTicket = response.data[ticketsLength - 1];
            if (theLastTicket.user_order.has_paid) {
              console.log(theLastTicket);
              setLastTicket(theLastTicket);
            }
          }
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
        // dispatch(toggleLoader(false));
      }
    };

    fetchTickets();
  }, [token, dispatch]);
  return (
    <>
      <div className="flex justify-center items-center mt-[1rem] relative">
        {lastTicket ? (
          <Link
            to={`/passenger/ride_ticket/${lastTicket?.user_order?.reference}`}
            className="w-full h-[112px] flex bg-zinc-100 p-4 rounded-[20px] justify-between items-start px-3 xs:px-1"
          >
            <div className="flex self-start gap-4">
              <img
                className="object-cover object-center w-12 h-12 rounded-full"
                src={lastTicket?.rider?.user_picture}
              />
              <div className="flex flex-col gap-2">
                <div className="flex flex-col items-start gap-1">
                  <h2 className="text-stone-900 text-[11.11px] font-semibold font-['Poppins'] leading-4">
                    {lastTicket?.rider?.first_name}{" "}
                    {lastTicket?.rider?.last_name}
                  </h2>
                  <div className="bg-yellow-100 rounded-[5px] h-5 flex justify-center items-center py-[2px] px-1">
                    <p className="text-stone-900 text-[7.72px] text-center font-normal font-['Poppins'] leading-none">
                      {lastTicket?.vehicle?.plate_no}
                    </p>
                  </div>
                </div>
                <div className="flex gap-[36px]">
                  <div className="flex flex-col justify-between gap-2">
                    <h2 className="text-neutral-400 text-[9.26px] font-normal font-['Poppins'] leading-none">
                      Pickup
                    </h2>
                    <p className=" text-stone-900 text-[9.26px] font-normal font-['Poppins'] leading-none">
                      {lastTicket?.user_order?.route_from}
                    </p>
                  </div>
                  <div className="flex flex-col justify-between gap-2">
                    <h2 className=" text-neutral-400 text-[9.26px] font-normal font-['Poppins'] leading-none">
                      Destination
                    </h2>
                    <p className="text-stone-900 text-[9.26px] font-normal font-['Poppins'] leading-none">
                      {lastTicket?.user_order?.bus_stop}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h1 className="text-neutral-900 text-[11.11px] font-semibold font-['Poppins'] leading-none">
                N {lastTicket?.user_order?.rider_price}
              </h1>
              <img
                className="object-cover object-center w-12 h-12 rounded-md"
                src={lastTicket?.vehicle?.car_pic}
              />
            </div>
          </Link>
        ) : (
          <div className="absolute mt-4 w-[90%] max-w-[390px]">
            {/* <EmptyPage text="No ride history." /> */}
          </div>
        )}
      </div>
    </>
  );
};

export default RideHistory;
