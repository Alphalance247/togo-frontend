import { Link } from "react-router-dom";
import NavBar from "./NavBar";
import messageProfilePic1 from "../../../assets/message-profile-pic-2.png";
import editIcon from "../../../assets/rider-edit-icon.png";
import carIcon from "../../../assets/rider-car-gray.png";
import arrowRight from "../../../assets/rider-arrow-right.png";
import moneyIcon from "../../../assets/rider-money.png";
import cardIcon from "../../../assets/rider-card.png";
import mapIcon from "../../../assets/rider-map.png";
import locationIcon from "../../../assets/rider-location.png";
// import cardIcon from "../../../assets/rider-card.png";
import logoutIcon from "../../../assets/rider-logout.png";
import clockIcon from "../../../assets/rider-clock-grey.png";
// import infoCircle from "../../../assets/rider-info-circle.png";
import {useNavigate} from 'react-router-dom'
import {useDispatch, useSelector} from 'react-redux'
import { signout } from "../../utils";

const Settings = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {user} = useSelector(state => state.user)
  const handleLogout = () => {
    signout(navigate, dispatch);
  }
  return (
    <div className="max-w-[390px] w-[90%] mx-auto pt-8 flex flex-col gap-4">
      <p className="poppins font-bold w-fit left-6 text-[20px] text-[#121212] ">
        Settings
      </p>
      <div className="w-full flex flex-col gap-8">
        <div className="w-full h-16 flex justify-between">
          <div className="w-fit h-16 flex gap-3">
            <img className="w-16 h-16 object-cover object-center rounded-full" src={user.user_picture} alt="" />
            <div className="w-fit h-11 flex flex-col gap-1 self-center">
              <p className="poppins font-semibold leading-6 text-[#121212]">
                {`${user.first_name} ${user.last_name}`}
              </p>
              <p className="poppins text-[11.11px] leading-4 text-[#949494]">
                {user.phone_no}
              </p>
            </div>
          </div>
          <Link to="/rider/settings/profile">
            <img
              className="w-[50px] h-[50px] self-center"
              src={editIcon}
              alt=""
            />
          </Link>
        </div>
        {/* Horizontal Line */}
        <div className="w-full border-b border-[#dddddd]"></div>
        <div className="w-full flex flex-col justify-between h-[368px]">
          <Link to="/rider/settings/vehicle">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit p-2 flex gap-4 items-center">
                <img className="w-5 h-5" src={carIcon} alt="" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Vehicle
                </p>
              </div>
              <img className="w-5 h-5" src={arrowRight} alt="" />
            </div>
          </Link>
          <Link to="/rider/settings/settlement">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit p-2 flex gap-4 items-center">
                <img className="w-5 h-5" src={moneyIcon} alt="" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Account Settlement
                </p>
              </div>
              <img className="w-5 h-5" src={arrowRight} alt="" />
            </div>
          </Link>
          <Link to="/rider/settings/routes">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit p-2 flex gap-4 items-center">
                <img className="w-5 h-5" src={mapIcon} alt="" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Routes
                </p>
              </div>
              <img className="w-5 h-5" src={arrowRight} alt="" />
            </div>
          </Link>
          <Link to="/rider/settings/bus-stops">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit p-2 flex gap-4 items-center">
                <img className="w-5 h-5" src={locationIcon} alt="" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Bus Stops
                </p>
              </div>
              <img className="w-5 h-5" src={arrowRight} alt="" />
            </div>
          </Link>
          <Link to="/rider/settings/trips">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit p-2 flex gap-4 items-center">
                <img className="w-5 h-5" src={clockIcon} alt="" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Trips
                </p>
              </div>
              <img className="w-5 h-5" src={arrowRight} alt="" />
            </div>
          </Link>
          <Link to="/rider/settings/support">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit p-2 flex gap-4 items-center">
                <img className="w-5 h-5" src={cardIcon} alt="" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Support
                </p>
              </div>
              <img className="w-5 h-5" src={arrowRight} alt="" />
            </div>
          </Link>
          {/* <div className="w-full h-8 pr-2 flex justify-between items-center">
            <div className="w-fit p-2 flex gap-4 items-center">
              <img className="w-5 h-5" src={cardIcon} alt="" />
              <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                Support
              </p>
            </div>
            <img className="w-5 h-5" src={arrowRight} alt="" />
          </div> */}
          {/* <div className="w-full h-8 pr-2 flex justify-between items-center">
            <div className="w-fit p-2 flex gap-4 items-center">
              <img className="w-5 h-5" src={infoCircle} alt="" />
              <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                About
              </p>
            </div>
            <img className="w-5 h-5" src={arrowRight} alt="" />
          </div> */}
          <div onClick={handleLogout} className="w-full h-8 cursor-pointer pr-2 flex justify-between items-center">
            <div className="w-fit p-2 flex gap-4 items-center">
              <img className="w-5 h-5" src={logoutIcon} alt="" />
              <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                Logout
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full mb-24">
        <NavBar currentRoute={"settings"} />
      </div>
    </div>
  );
};

export default Settings;
