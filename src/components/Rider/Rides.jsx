/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import NavBar from "./NavBar";
import profileIcon from "../../../assets/profile-2user.png";
import fromHereToThere from "../../../assets/from-here-to-there.png";
import arrowDown from "../../../assets/rider-arrow-down.png";
import blackCheckBox from "../../../assets/black-checkbox.png";
import lightCheckBox from "../../../assets/light-checkbox.png";
import { useDispatch, useSelector } from "react-redux";
import { addRides, updateRides, removeRides } from "../../reducers/ridesReducer";
import { newNotification } from "../../reducers/notificationReducer";
import { getRiderRides, updateRideStatus, } from "../../services/rider";
import EmptyPage from "../common/EmptyPage";
import { toggleLoader } from "../../reducers/loaderReducer";

const RideStatus = ({ updateShowStatus, rideId }) => {
  // const [showLoader, toggleLoader(] = useState(false);
  const rides = useSelector((state) => state.rides);
  const ride = rides.find((ride) => ride.id === rideId);
  const { token } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const [currentStatus, setCurrentStatus] = useState({
    pickup: false,
    onTheMove: false,
    completed: false,
  });

  useEffect(() => {
    const retrieveCurrentStatus = () => {
      setCurrentStatus({
        pickup: ride?.rider_order_status === "Pick Up",
        onTheMove: ride?.rider_order_status === "On Transit",
        completed: ride?.rider_order_status === "Completed",
      });
    };
    retrieveCurrentStatus();
  }, [ride]);

  const updateCurrentStatus = async (status) => {
    setCurrentStatus({
      pickup: status === "pickup",
      onTheMove: status === "onTheMove",
      completed: status === "completed",
    });
    let newStatus;
    switch (status) {
      case "pickup":
        if (currentStatus.pickup) return;
        newStatus = "Pick Up";
        break;
      case "onTheMove":
        if (currentStatus.onTheMove) return;
        newStatus = "On Transit";
        break;
      case "completed":
        if (currentStatus.completed) return;
        newStatus = "Completed";
        break;
      default:
        break;
    }

    if (newStatus) {
      try {
        dispatch(toggleLoader((true)));
        const formData = new FormData();
        formData.append("rider_order_status", [newStatus]);
        const response = await updateRideStatus(token, rideId, formData);
        if (response.status === 200) {
          dispatch(toggleLoader((false)));
          if (newStatus === "Completed") dispatch(removeRides(rideId));
          else dispatch(updateRides({ id: rideId, status: newStatus }));
          dispatch(
            newNotification({
              message: `${ride.passenger?.first_name} ride ${newStatus}`,
              extraMessage: "",
              type: "success",
            })
          );
          updateShowStatus(rideId, false);
        }
      } catch (error) {
        dispatch(toggleLoader((false)));
        console.log(error.message);
        dispatch(
          newNotification({
            message: "Failed to update ride status",
            extraMessage: error.message,
            type: "error",
          })
        );
        updateShowStatus(rideId, false);
      }
    }
  };

  // Function to handle clicking outside the modal
  const handleClickOutside = () => {
    // Close the modal by updating the showStatus state
    updateShowStatus(rideId, false);
  };

  return (
    <div
      onClick={handleClickOutside} // Call the handleClickOutside function when clicking outside the modal
      className="fixed z-50 top-0 bottom-0 right-0 left-0 flex justify-center items-end bg-black bg-opacity-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[390px] z-[100] h-[358px] p-3 rounded-[30px] rounded-b-[10px] bg-white"
      >
        <p className="text-center poppins leading-6 font-semibold text-[#121212] mt-3">
          Ride Status
        </p>
        <div className="mt-[33px] h-[152px]  flex flex-col justify-between ">
          <div
            onClick={() => updateCurrentStatus("pickup")}
            className="h-10 w-full rounded-[10px] p-3 bg-[#f3f3f3] flex justify-between"
          >
            <p className="w-fit poppins leading-4 text-[13.33px] text-[#1d1e1d] ">
              Pick up
            </p>
            {currentStatus.pickup ? (
              <img src={blackCheckBox} alt="" />
            ) : (
              <img src={lightCheckBox} alt="" />
            )}
          </div>
          <div
            onClick={() => updateCurrentStatus("onTheMove")}
            className="h-10 w-full rounded-[10px] p-3 bg-[#f3f3f3] flex justify-between"
          >
            <p className="w-fit poppins leading-4 text-[13.33px] text-[#1d1e1d] ">
              On the move
            </p>
            {currentStatus.onTheMove ? (
              <img src={blackCheckBox} alt="" />
            ) : (
              <img src={lightCheckBox} alt="" />
            )}
          </div>
          <div
            onClick={() => updateCurrentStatus("completed")}
            className="h-10 w-full rounded-[10px] p-3 bg-[#f3f3f3] flex justify-between"
          >
            <p className="w-fit poppins leading-4 text-[13.33px] text-[#1d1e1d] ">
              Completed
            </p>
            {currentStatus.completed ? (
              <img src={blackCheckBox} alt="" />
            ) : (
              <img src={lightCheckBox} alt="" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Ride = () => {
  const [showStatus, setShowStatus] = useState({});
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.user);
  const rides = useSelector((state) => state.rides);
  console.log(rides);

  useEffect(() => {
    const fetchRides = async () => {
      try {
        dispatch(toggleLoader((true)));
        const response = await getRiderRides(token);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          dispatch(addRides(response.data?.orders));
          const newRides = [
            {
              id: 0,
              passenger: {
                id: 0,
                first_name: "Bola",
                last_name: "Joko",
                email: "string",
                phone_no: "string",
                created_at: "2019-08-24T14:15:22Z",
                user_picture: "http://example.com",
                is_verified: true,
                user_type: "rider",
                online_status: "string",
                rider_rating: "string",
              },
              route_from: "Bosso",
              bus_stop: "GK",
              rider_price: "500",
              trip_duration: "0hr 45mins",
              reference: "string",
              passenger_order_status: "Pending",
              rider_order_status: "Pick Up",
              rider_pay_ref: "59fd7b4d-1b74-430d-a8ef-c210978a7221",
              has_paid: true,
              order_datetime: "2019-08-24T14:15:22Z",
              accept_order: true,
              payment_type: "Pending",
              trip: 0,
              landmark: 0,
            },
            {
              id: 1,
              passenger: {
                id: 0,
                first_name: "Adams",
                last_name: "Badmus",
                email: "string",
                phone_no: "string",
                created_at: "2019-08-24T14:15:22Z",
                user_picture: "http://example.com",
                is_verified: true,
                user_type: "rider",
                online_status: "string",
                rider_rating: "string",
              },
              route_from: "Bosso",
              bus_stop: "Kpakungu",
              rider_price: "400",
              trip_duration: "0hr 30mins",
              reference: "string",
              passenger_order_status: "Pending",
              rider_order_status: "On Transit",
              rider_pay_ref: "59fd7b4d-1b74-430d-a8ef-c210978a7221",
              has_paid: false,
              order_datetime: "2019-08-24T14:15:22Z",
              accept_order: true,
              payment_type: "Pending",
              trip: 0,
              landmark: 0,
            },
          ];
          dispatch(addRides(newRides));
        }
      } catch (error) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Failed to fetch orders",
            extraMessage: error.message,
            type: "error",
          })
        );
      }
    };
    fetchRides();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateShowStatus = (rideId, value) => {
    setShowStatus((prevState) => ({
      ...prevState,
      [rideId]: value,
    }));
  };

  return (
    <div className="max-w-[390px] w-[90%] mx-auto pt-8 flex flex-col gap-4">
       
      <p className="poppins font-bold w-fit left-6 text-[20px] text-[#121212] ">
        Ride Status
      </p>
      {rides.length > 0 ? (
        <div className="w-full flex flex-col gap-4 ">
          {rides.map((ride) => (
            <div
              key={ride.id}
              className="w-full h-[162px] relative rounded-[30px] py-4 px-[18px] flex flex-col justify-between bg-[#F3F3F3]"
            >
              <div className="w-[90%] h-10 pb-[6px] flex justify-between ">
                <div className="h-12 flex gap-4">
                  <img className="w-3" src={fromHereToThere} alt="" />
                  <div className="w-fit h-12 flex flex-col gap-[150px]">
                    <div className="w-[75px] h-12 flex flex-col gap-6 ">
                      <p className="w-full h-4 poppins text-[13.11px] leading-3 text-[#1d1e1d]">
                        {ride?.route_from}
                      </p>
                      <p className="w-full h-4 poppins text-[13.11px] leading-4 text-[#1d1e1d]">
                        {ride?.bus_stop}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-6">
                  <div className="w-fit h-[30px] flex gap-2 absolute right-6">
                    <img className="w-4 h-4" src={profileIcon} alt="" />
                    <p className="poppins text-[12.11px] leading-4 text-black whitespace-nowrap pt-[1px]">
                      {ride?.passenger.first_name} {ride.passenger.last_name}
                    </p>
                  </div>
                  <p
                    className={`poppins text-[12.11px] font-bold absolute top-[3.1rem] right-6 ${
                      ride?.has_paid ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {ride?.has_paid ? "Paid" : "Pending"}
                  </p>
                </div>
              </div>

              <div
                onClick={() => updateShowStatus(ride.id, true)}
                className="w-full h-10 rounded-[10px] p-3 flex justify-between bg-white"
              >
                <p className="w-fit leading-4 poppins text-[13.33px] text-[#121212] ">
                  Ride Status
                </p>
                <img src={arrowDown} alt="" />
              </div>
              {showStatus[ride.id] && (
                <RideStatus
                  updateShowStatus={updateShowStatus}
                  rideId={ride.id}
                />
              )}
            </div>
          ))}
        </div>
      ) : (
        <EmptyPage text={"There are currently no rides."} />
      )}

      <div className="w-full mb-24">
        <NavBar currentRoute={"rides"} />
      </div>
    </div>
  );
};

export default Ride;
