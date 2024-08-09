/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import HomeDark from "../../../assets/rider-home-dark.png";
import HomeLight from "../../../assets/rider-home-light.png";
import OrderLight from "../../../assets/rider-order-light.png";
import OrderDark from "../../../assets/rider-order-dark.png";
import TicketLight from '../../../assets/Ticket.png';
import TicketDark from '../../../assets/Ticket 1.png';
import SettingsLight from "../../../assets/rider-settings-light.png";
import SettingsDark from "../../../assets/rider-settings-dark.png";
const NavBar = ({currentRoute}) => {
  return (
    <div className="h-[100px] fixed bottom-0 pt-[12px] px-[25px] pb-[32px] bg-white w-full">
      <div className="w-[90%] sm:gap-[42px] sm:justify-start py-[12px] flex  justify-between items-center bg-white">
          <Link to={"/passenger/home"}><img className="w-[53]" src={ currentRoute === "home" ? HomeDark : HomeLight} alt="" /></Link>
          <Link to={"/passenger/order"}><img className="w-[53]" src={currentRoute === "order" ? OrderDark : OrderLight} alt="" /></Link>
          <Link to={"/passenger/tickets"}><img className="w-[53]" src={currentRoute === "ticket" ? TicketDark : TicketLight} alt="" /></Link>
          <Link to={"/passenger/settings"}><img className="w-[53]" src={currentRoute === "settings" ? SettingsDark :SettingsLight} alt="" /></Link>
      </div>
    </div>
  );
};

export default NavBar;
