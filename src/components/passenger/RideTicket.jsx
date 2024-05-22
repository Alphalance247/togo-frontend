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

const RideTicket = () => {
  return (
    <div className="max-w-[390px] poppins w-full mx-auto bg-black h-screen overflow-x-hidden overflow-y-hidden">
      <div className="w-full flex">
        <div className="flex gap-4 pt-12 px-4">
          <img src={riderPic} className="w-12 h-12 rounded-full" alt="" />
          <div className="flex flex-col gap-1">
            <p className="text-white font-semibold text-[13.63px] text-wrap break-words w-[14ch]">
              {"Daniel"} {"Rasheed"}
            </p>
            <div className="flex gap-2 h-4 items-center">
              <p className="text-[13.33px] text-white">Toyota corolla</p>
              <p className="w-[62px] h-6 rounded-md p-1 flex justify-center items-center gap-2 bg-[#F8F1BA] text-[10.11px] text-[#1D1E1D] font-semibold">
                {"ABTW578E"}
              </p>
            </div>
          </div>
          <div className="flex gap-2 items-start ml-4">
            <img src={message} className="w-10 h-10" alt="" />
            <img src={call} className="w-10 h-10" alt="" />
          </div>
        </div>
      </div>

      <div className="h-[600px] w-full bg-white mt-[80px] p-0 rounded-t-[30px] relative">
        <img
          src={Car}
          alt="The rider's car"
          className="w-[95px] h-[95px] rounded-xl absolute left-[254px] -top-12"
        />
        <div className="flex flex-col gap-8 px-4 pt-4">
          <div className=" flex flex-col gap-8 w-full">
            <div className="flex flex-col gap-8 w-[240px]">
              <div className="flex gap-2 items-center">
                <img src={calendarIcon} className="w-4 h-4" alt="" />
                <p className="text-[11.33px] poppins font-thin">
                  Thursday 9th September, 2024
                </p>
              </div>

             <div className="h-12 flex gap-4">
                  <img className="w-3" src={fromHereToThere} alt="" />
                  <div className="w-fit h-12 flex flex-col gap-[150px]">
                    <div className="w-[75px] h-12 flex flex-col gap-6 ">
                      <p className="w-full h-4 poppins text-[13.11px] leading-3 text-[#1d1e1d]">
                        Gwagalada
                      </p>
                      <p className="w-full h-4 poppins text-[13.11px] leading-4 text-[#1d1e1d]">
                        Minna
                      </p>
                    </div>
                  </div>
                </div>
            </div>

            <div className="flex items-center">
              <div className="w-[45px] pl-4 flex">
                {[1,2,3].map((order, index) => (
                  <img
                    key={index}
                    src={riderPic}
                    className="w-8 h-8 rounded-full -ml-4"
                    alt=""
                  />
                ))}
              </div>
              <p className="poppins text-[11.5px] ml-8 ">
                You and 3 other passengers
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
                <p className="">N 5500</p>
                <p>-</p>
              </div>

            </div>
          </div>

          <Link
            className="w-full poppins mt-8 rounded-[10px] py-3 px-[110px] h-12 bg-[#1d1e1d] text-white mx-auto"
          >
            Share Receipt
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RideTicket;
