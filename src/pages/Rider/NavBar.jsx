/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import HomeDark from "../../../assets/rider-home-dark.png";
import HomeLight from "../../../assets/rider-home-light.png";
import OrderLight from "../../../assets/rider-order-light.png";
import OrderDark from "../../../assets/rider-order-dark.png";
import RideLight from "../../../assets/rider-ride-light.png";
import RideDark from "../../../assets/rider-ride-dark.png";
import SettingsLight from "../../../assets/rider-settings-light.png";
import SettingsDark from "../../../assets/rider-settings-dark.png";
const NavBar = ({ currentRoute }) => {
  return (
    <div className="h-[100px] fixed bottom-0 pt-[12px] sm:px-0 pb-[32px] bg-white w-full">
      <div className="w-[90%] max-w-[620px]   py-[12px] flex  justify-between items-center bg-white">
        <Link to={"/rider/home"}>
          <img
            className="w-[53]"
            src={currentRoute === "home" ? HomeDark : HomeLight}
            alt=""
          />
        </Link>
        <Link to={"/rider/orders"}>
          <img
            className="w-[53]"
            src={currentRoute === "orders" ? OrderDark : OrderLight}
            alt=""
          />
        </Link>
        <Link to={"/rider/rides"}>
          <img
            className="w-[53]"
            src={currentRoute === "rides" ? RideDark : RideLight}
            alt=""
          />
        </Link>
        <Link to={"/rider/settings"}>
          <img
            className="w-[53]"
            src={currentRoute === "settings" ? SettingsDark : SettingsLight}
            alt=""
          />
        </Link>
      </div>
    </div>
  );
};

export default NavBar;
