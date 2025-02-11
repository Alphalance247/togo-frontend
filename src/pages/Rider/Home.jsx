import { useEffect, useState } from "react";
import NavBar from "./NavBar";
import Rectangle1 from "../../../assets/Rectangle-1.png";
import Rectangle2 from "../../../assets/fast-forward.png";
import goldCoinNaira from "../../../assets/gold-coin-naira-icon.png";
import carIcon from "../../../assets/rider-car.png";
import clockIcon from "../../../assets/rider-clock.png";
import starIcon from "../../../assets/rider-star.png";
import telephoneIcon from "../../../assets/telephone-accept-call-icon.png";
import notificationMessageIcon from "../../../assets/notification-message-icon.png";
import { useDispatch, useSelector } from "react-redux";
import { newNotification } from "../../reducers/notificationReducer";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { getTripsDetails, updateOnlineStatus } from "../../services/rider";
import { updateUser } from "../../reducers/userReducer";
import { toggleLoader } from "../../reducers/loaderReducer";

const Home = () => {
  const { token, user } = useSelector((state) => state.user);
  const onlineStatus = user?.online_status;
  const profilePic = user?.user_picture;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [tripDetails, setTripDetails] = useState(null)

  useEffect(() => {
    const fetchTripDetails = async () => {
      try {
        dispatch(toggleLoader(true))
        const response = await getTripsDetails(token);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          setTripDetails(response.data)
        }
      } catch (error) {
        console.error(error);
        dispatch(toggleLoader(false));
      }
    };
    fetchTripDetails()
  }, []);

  const handleGoOnline = async () => {
    try {
      dispatch(toggleLoader(true));
      const response = await updateOnlineStatus(token, onlineStatus);

      if (response.status === 200) {
        dispatch(toggleLoader(false));
        console.log(response.data?.status);
        if (response.data?.status === "true") {
          dispatch(
            newNotification({
              message: `Hello ${user?.first_name}, you're now online`,
              extraMessage: "You can now receive orders",
              type: "success",
            })
          );
          const userData = JSON.parse(
            window.localStorage.getItem("TogoUserData")
          );
          const updatedUserData = {
            token: userData.token,
            user: {
              ...userData.user,
              online_status: "True",
            },
          };
          dispatch(
            updateUser({
              token: updatedUserData.token,
              user: updatedUserData.user,
            })
          );
          window.localStorage.setItem(
            "TogoUserData",
            JSON.stringify(updatedUserData)
          );
        } else if (response.data?.status === "false") {
          dispatch(
            newNotification({
              message: `Hello ${user?.first_name}, you're now offline`,
              extraMessage: "You will no longer receive orders",
              type: "warning",
            })
          );
          const userData = JSON.parse(
            window.localStorage.getItem("TogoUserData")
          );
          const updatedUserData = {
            ...userData,
            user: {
              ...userData.user,
              online_status: "False",
            },
          };
          dispatch(
            updateUser({
              token: updatedUserData?.token,
              user: updatedUserData?.user,
            })
          );
          window.localStorage.setItem(
            "TogoUserData",
            JSON.stringify(updatedUserData)
          );
        }
      }
    } catch (error) {
      dispatch(toggleLoader(false));
      if (error.response) {
        if (
          error.response?.data?.message ===
          "Please update trip duration and rider price before going online"
        ) {
          dispatch(
            newNotification({
              message: "Update route to go online!",
              extraMessage: "Add price and duration to your route",
              type: "warning",
            })
          );
          navigate("/rider/routes");
        }  else if (error.response?.status === 403) {
          dispatch(
            newNotification({
              message: "Add payment details to go online!",
              type: "warning",
            })
          );
          navigate("/rider/settings/settlement");
        } else if (
          error.response.data?.messages[0].message !==
          "Token is invalid or expired"
        ) {
          dispatch(
            newNotification({
              message: "Something went wrong!",
              extraMessage: "Please try again or send report",
              type: "error",
            })
          );
          console.error("Error while making request:", error);
        }
      } else if (error.request) {
        if (error.message === "Network Error") {
          dispatch(
            newNotification({
              message: "Network error!",
              extraMessage: "Please Check your internet connection",
              type: "warning",
            })
          );
          console.error(
            "Network Error: Please check your internet connection."
          );
        } else {
          console.error("Request made but no response received:", error);
          dispatch(
            newNotification({
              message: "Something went wrong!",
              extraMessage: "Please try again or send report",
              type: "error",
            })
          );
        }
      }
    }
  };

  return (
    <div className="max-w-[640px] w-[90%] mx-auto">
       
      <div className="flex justify-between">
        <div className="rider-welcome flex flex-col">
          <h3 className="font-bold text-[20px] leading-6 text-[#121212] w-fit h-6 absolute top-8">
            Hi {user?.first_name}
          </h3>
          <p className="w-[115px] h-4 absolute top-16 text-[13.11px] leading-4 text-black ">
            Welcome aboard
          </p>
        </div>
        <div className="w-10 h-10 rounded-full mt-8 bg-[#e8e9e8]">
          <img className="w-full h-full rounded-full object-cover object-center" src={profilePic} alt="" />
        </div>
      </div>

      <div className="flex mt-6 flex-col">
        <div
          onClick={handleGoOnline}
          className={
            onlineStatus === "False"
              ? "flex justify-around w-full h-[72px] bg-[#e8e9e8] text-black font-bold  rounded-[20px] cursor-pointer"
              : "flex justify-around flex-row-reverse w-full h-[72px] bg-[#cdfbe4] font-bold text-black rounded-[20px] cursor-pointer"
          }
        >
          <div className="flex gap-[5px] mt-4 w-[99px] h-10">
           {onlineStatus === "False" && ([1, 2, 3, 4].map((el) => {
              return (
                <div key={el} className="w-[21px] h-10">
                  <img
                    className={
                      onlineStatus === "True"
                        ? "rotate-180 absolute transition-all duration-200 ease-in"
                        : "transition-all duration-200 ease-out"
                    }
                    src={Rectangle1}
                  />
                </div>
              );
            }))}
            {onlineStatus === "True" && ([1, 2, 3].map((el) => {
              return (
                <div key={el} className="w-[21px] h-10">
                  <img
                    className={
                      onlineStatus === "True"
                        ? "rotate-180 absolute transition-all duration-200 ease-in w-12"
                        : "transition-all duration-200 ease-out"
                    }
                    src={Rectangle2}
                  />
                </div>
              );
            }))}

          </div>

          <p className="go-online w-[95px] h-6 mt-6 font-semibold leading-6 text-lg">
            {onlineStatus === "False" ? "Go Online" : "Go Offline"}
          </p>
        </div>

        <div className="w-full h-[144px] rounded-[20px] bg-[#FCF8DE] mt-6 relative">
          <p className="today-earning absolute top-[72px] left-[26px] xs:left-[10px] xs:text-[11.11px] text-[13.11px] leading-4 text-center text-[#525252] w-[101px] h-4">
            Today Earnings
          </p>
          <p className="earnings-amount w-[82px] h-[32px] absolute top-[88px] xs:left-[18px] left-[26px] font-bold xs:text-[21px] text-[25px] leading-8 text-black ">
            N{tripDetails?.today_earnings}
          </p>
          <div className="w-[155px] xs:w-[145px] h-[183px] absolute top-[43px] xs:left-[101px] left-[151px]">
            <img src={goldCoinNaira} alt="" />
          </div>
          <div className="w-[74px] h-[58px] absolute top-[14px] right-[20px] flex flex-col gap-[10px]  ">
            <div className="w-[72px] h-6 rounded-md py-1 px-1 flex items-start gap-2 bg-[#F8F1BA]">
              <div className="w-4 h-4">
                <img src={carIcon} alt="" />
              </div>
              <p className="trips w-[36px] text-[9.11px] text-[#171817]">
                {tripDetails?.trips} Trips
              </p>
            </div>
            <div className="w-full h-6 rounded-md py-1 px-1 flex items-start gap-2 bg-[#F8F1BA]">
              <div className="w-4 h-4">
                <img src={clockIcon} alt="" />
              </div>
              <p className="trips w-full text-[8.11px] text-[#171817]">
                {tripDetails?.hrs}
              </p>
            </div>
          </div>
        </div>

        <div className="driver-score-card w-full h-[128px] flex justify-between gap-5 mt-6">
          <div className="w-[50%] h-[128px] rounded-[20px] bg-[#1D1E1D] relative">
            <p className="w-[67px] h-4 absolute top-[61px] xs:left-[11px] left-[21px] xs:text-[9.11px] text-[11.11px] leading-4 text-center text-white opacity-80">
              Driver Score
            </p>
            <p className="w-[47px] h-8 absolute top-[77px] xs:left-[15px] left-[21px] font-bold xs:text-[20px] text-[23.04px] leading-8 text-white ">
              {tripDetails?.driver_score}%
            </p>
            <div className="w-[35px] h-4 absolute top-[21px] right-[7px] flex items-center gap-1">
              <img className="w-3 h-3" src={starIcon} alt="" />
              <p className="w-[19px] h-4 text-[11.5px] leading-4 text-white opacity-80 mt-[2px]">
                {tripDetails?.rating}.0
              </p>
            </div>
          </div>

          <div className="w-[50%] h-[128px] rounded-[20px] bg-[#E8E9E8] relative">
            <p className="w-[77px] h-[32px] absolute top-[48px] xs:left-[14px] left-[23px] xs:text-[11.11px] text-[11.8px] leading-4 text-[#525252] ">
              Confirmation
              <br /> Rate
            </p>
            <p className="w-[47px] text-wrap absolute top-[77px] xs:left-[14px] left-[23px] font-bold xs:text-[20px] text-[23.04px] leading-8 text-black">
              {(Number(tripDetails?.confirmation_rate)).toFixed(2)}%
            </p>
          </div>
        </div>

        <Link
          to={"/rider/inbox"}
          className="inbox w-full h-[104px] rounded-[20px] bg-[#E8E9E8] relative mt-6 -z-0"
        >
          <p className="w-[99px] h-6 absolute top-[56px] left-[25px] font-semibold leading-6 text-black">
            Inbox/Calls
          </p>
          <div className="w-[71px] h-[69px] absolute top-[52px] right-[39px]">
            <img src={telephoneIcon} alt="" />
          </div>
          <div className="w-[89px] h-[107px] absolute top-[10px] right-[17px] -z-10 ">
            <img src={notificationMessageIcon} alt="" />
          </div>
        </Link>

        <Link
          to={"/rider/routes"}
          className="w-full h-[168px] mt-6 rounded-[20px] bg-[#E8E9E8] xs:bg-[-50px] mb-8 relative"
        >
          <p className="absolute top-[126px] text-sm sm:text-base left-6 font-bold  leading-4 text-[#1D1E1D] ">
            Update Your Routes & Bus Stops
          </p>
          <div className="w-8 h-8 absolute top-[30px] xs:left-[186px] ns:left-[270px] left-[246px] bg-[#0A0B0A] opacity-20 rounded-2xl"></div>
          <div className="w-3 h-3 absolute top-[40px] xs:left-[196px] ns:left-[280px] left-[256px] border border-[#E8E9E8] bg-[#1D1E1D] rounded-md "></div>
        </Link>
      </div>
      <div className="w-full mb-24">
        <NavBar currentRoute={"home"} />
      </div>
    </div>
  );
};

export default Home;
