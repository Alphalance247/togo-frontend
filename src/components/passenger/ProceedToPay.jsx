import profilePic from "../../../assets/message-profile-pic-3.png";
import profilePic1 from "../../../assets/message-profile-pic-1.png";
import profilePic2 from "../../../assets/message-profile-pic-2.png";
import profilePic4 from "../../../assets/message-profile-pic-4.png";
import star from "../../../assets/star.png";
import Car from "../../../assets/Motor-car.png";
import bulletCircle from "../../../assets/dark-circle.png";
import directionArrows from '../../../assets/arrow-up-and-down.png'

const ProceedToPay = () => {
  return (
    <div className="max-w-[390px] poppins w-full mx-auto bg-black h-screen overflow-x-hidden overflow-y-hidden">
      <div className="w-[90%] flex">
        <div className="w-[200px] flex justify-between pt-12 pl-4">
          <img src={profilePic} className="w-12 h-12" alt="" />
          <div className="flex flex-col justify-between">
            <p className="text-white font-semibold text-[15.33px]">
              Daniel Rasheed
            </p>
            <div className="flex justify-between w-10 h-4">
              <img src={star} className="" alt="" />
              <p className="text-white text-[11.11px]">4.5</p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[600px] w-full bg-white mt-[80px] p-0 rounded-t-[30px] relative">
        <img
          src={Car}
          alt=""
          className="w-40 h-[135px] absolute left-[204px] -top-16"
        />
        <div className="flex flex-col gap-8 px-4 pt-4">
          <div className=" flex flex-col gap-8 w-full">
            <div className="flex flex-col w-[240px]">
              <p className="font-bold text-[19.2x] poppins mt-8">N 5, 500</p>
              <div className="flex gap-2 items-center">
                <p className="text-[13.33px] text-[#1D1E1D]">Toyota Corolla</p>
                <p className="w-[62px] h-6 rounded-md p-1 flex items-start gap-2 bg-[#F8F1BA] text-[11.11px] text-[#1D1E1D] font-semibold">
                  ABJ123CD
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center w-[240px]">
              <div className="w-[88px] flex">
                <img src={profilePic1} alt="" />
                <img src={profilePic2} className="-ml-3" alt="" />
                <img src={profilePic4} className="-ml-3" alt="" />
              </div>
              <p className="poppins text-[9.5px]">You and 3 other passengers</p>
            </div>

            <div className="bg-[#f3f3f3] rounded-[20px] py-[14px] px-[24px] flex justify-between items-center h-[112px] w-full">
              <div className="flex flex-col gap-8">

                <div className="flex gap-2 items-center">
                  <img className="w-3 h-3" src={bulletCircle} />
                  <p className="text-[14.33px]">Gwagalada</p>
                </div>

                <div className="flex gap-2 items-center">
                  <img className="w-3 h-3" src={bulletCircle} />
                  <p className="text-[14.33px]">Minna</p>
                </div>

              </div>

              <img className="w-10 h-10" src={directionArrows} alt="" />
            </div>
          </div>

          <button onClick={e => e.preventDefault()} className="w-full poppins mt-8 rounded-[10px] py-3 px-[110px] h-12 bg-[#1d1e1d] text-white mx-auto">
            Proceed to pay
        </button>
        </div>
      </div>
    </div>
  );
};

export default ProceedToPay;
