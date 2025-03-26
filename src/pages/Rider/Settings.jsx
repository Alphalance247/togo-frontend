import { Link } from "react-router-dom";
import NavBar from "./NavBar";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signout } from "../../utils";
import { deleteAccount } from "../../services/authentication";
import { toggleLoader } from "../../reducers/loaderReducer";
import { newNotification } from "../../reducers/notificationReducer";
import { PiTrashSimpleBold } from "react-icons/pi";
import DeleteAccountPromptModal from "../passenger/components/DeleteAccountPromptModal";
import { useState } from "react";
import {
  CarFrontIcon,
  Headphones,
  LogOut,
  ArrowRightCircle,
  Edit3Icon,
  Wallet,
  MapPin,
  Route,
} from "lucide-react";

const Settings = () => {
  const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.user);
  const handleLogout = () => {
    signout(navigate, dispatch);
  };

  const handleShowDeleteAccountModal = (bool) => {
    setShowDeleteAccountModal(bool);
  };
  const handleDeleteAccount = async () => {
    try {
      dispatch(toggleLoader(true));
      const response = await deleteAccount(token);
      if (response.status === 201) {
        dispatch(toggleLoader(false));
        setShowDeleteAccountModal(false);
        dispatch(
          newNotification({
            message: "Account delete request",
            extraMessage: "Your account will be deleted in 31 days",
            type: "warning",
          })
        );
      }
    } catch (error) {
      console.error("Something went wrong", error);
      dispatch(toggleLoader(false));
      if (error.response) {
        console.log(
          error.response.data.error ===
            "You have already requested account deletion."
        );
        if (
          error.response.data.error ===
          "You have already requested account deletion."
        ) {
          setShowDeleteAccountModal(false);
          dispatch(
            newNotification({
              message: "Account delete request",
              extraMessage: "You already requested to delete your account",
              type: "warning",
            })
          );
        }
      } else {
        dispatch(
          newNotification({
            message: "Something went wrong!",
            extraMessage: "Please try again or send report",
            type: "error",
          })
        );
      }
    }
  };
  return (
    <div className="max-w-[640px] w-[90%] mx-auto pt-8 flex flex-col gap-4">
      <p className="poppins font-bold w-fit left-6 text-[20px] text-[#121212] ">
        Settings
      </p>
      <div className="w-full flex flex-col gap-8">
        <div className="w-full h-16 flex justify-between items-center">
          <div className="w-fit h-16 flex gap-3">
            <img
              className="w-16 h-16 object-cover object-center rounded-full"
              src={user.user_picture}
              alt=""
            />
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
            <Edit3Icon className="w-8 h-8 self-center" />
          </Link>
        </div>
        {/* Horizontal Line */}
        <div className="w-full border-b border-[#dddddd]"></div>
        <div className="w-full flex flex-col gap-8 justify-between">
          <Link to="/rider/settings/vehicle">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit p-2 flex gap-4 items-center">
                <CarFrontIcon className="w-5 h-5" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Vehicle
                </p>
              </div>
              <ArrowRightCircle className="w-5 h-5"  />
            </div>
          </Link>
          <Link to="/rider/settings/settlement">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit p-2 flex gap-4 items-center">
                <Wallet className="w-5 h-5" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Account Settlement
                </p>
              </div>
              <ArrowRightCircle className="w-5 h-5"  />
            </div>
          </Link>
          <Link to="/rider/settings/routes">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit p-2 flex gap-4 items-center">
                <Route className="w-5 h-5" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Routes
                </p>
              </div>
              <ArrowRightCircle className="w-5 h-5"  />
            </div>
          </Link>
          <Link to="/rider/settings/bus-stops">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit p-2 flex gap-4 items-center">
                <MapPin className="w-5 h-5" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Bus Stops
                </p>
              </div>
              <ArrowRightCircle className="w-5 h-5"  />
            </div>
          </Link>

          <Link to="/rider/settings/support">
            <div className="w-full h-8 pr-2 flex justify-between items-center">
              <div className="w-fit p-2 flex gap-4 items-center">
                <Headphones className="w-5 h-5" />
                <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                  Support
                </p>
              </div>
              <ArrowRightCircle className="w-5 h-5"  />
            </div>
          </Link>

          <div
            onClick={handleLogout}
            className="w-full h-8 cursor-pointer pr-2 flex justify-between items-center"
          >
            <div className="w-fit p-2 flex gap-4 items-center">
              <LogOut className="w-5 h-5 text-red-500 transform scale-x-[-1]" />
              <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                Logout
              </p>
            </div>
          </div>

          <div
            onClick={() => handleShowDeleteAccountModal(true)}
            className="w-full h-8 cursor-pointer pr-2 flex justify-between items-center"
          >
            <div className="w-fit p-2 flex gap-4 items-center">
              <PiTrashSimpleBold size={20} color="red" />
              <p className="leading-4 poppins text-[15px] text-[#1d1e1d]">
                Delete Account
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full mb-24">
        <NavBar currentRoute={"settings"} />
      </div>
      {showDeleteAccountModal && (
        <DeleteAccountPromptModal
          handleShowDeleteAccountModal={handleShowDeleteAccountModal}
          handleDeleteAccount={handleDeleteAccount}
        />
      )}
    </div>
  );
};

export default Settings;
