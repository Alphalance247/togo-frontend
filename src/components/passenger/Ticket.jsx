// import HomeLight from '../../../assets/Home1.png';
// import OrderLight from '../../../assets/order.png';
// import TicketDark from '../../../assets/Ticket 1.png';
// import SettingsLight from '../../../assets/settings.png';
// import { Link } from 'react-router-dom';
import NavBar from "./NavBar";
import Line from "../../../assets/line_with_motor.png";

const Ticket = () => {
  return (
    <div className="w-[90%] max-w-[390px] mx-auto">
      <div className="w-full mt-[2rem] mb-[1rem] text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal">
        Tickets
      </div>
      <div className="w-full mt-4 flex gap-4">
        <div className="flex flex-col w-full rounded-[10px] h-[130px] p-4 gap-5 bg-[#F3F3F3]">
          <div className="w-full flex h-6 justify-between items-center">
            <div className="flex items-center w-[94px] h-6 gap-4">
              <p className="poppins font-bold text-[13.33px] leading-4 text-[#1d1e1d]  ">
                Car
              </p>
              <div className="bg-[#f8f18a] w-[53px] h-6 rounded-[5px] p-1 flex justify-center items-center">
                <p className="poppins font-bold text-[9.26px] text-[#1d1e1d]">
                  ABJ123CD
                </p>
              </div>
            </div>
            <p className="poppins font-bold leading-4 text-[13.33px] text-[#121212]">
              N 5,500
            </p>
          </div>

          <div className="flex justify-between items-center text-[#1d1e1e]">
            <p className="poppins ssm:text-[9.33px] leading-4 text-[11.11px]">8:20 am</p>
            <img src={Line} className="xxsm:w-[164px]" alt="" />
            <p className="poppins ssm:text-[9.33px] leading-4 text-[11.11px]">9:30 am</p>
          </div>

          <div className="flex justify-between items-center text-[#1d1e1e]">
            <p className="poppins text-[13.33px] leading-4">Gwagalada</p>
            <p className="poppins text-[9.26px] leading-4 text-[#949494]  ">1hr 10mins</p>
            <p className="poppins text-[13.33px] leading-4">Minna</p>
          </div>
        </div>
      </div>

      <div className="w-full mb-24">
        <NavBar currentRoute={"ticket"} />
      </div>
    </div>
  );
};

export default Ticket;
