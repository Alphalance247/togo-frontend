import moneyOutline from "../../../assets/rider-money.png";
import fromHereToThere from "../../../assets/from-here-to-there.png";

const DriverRideRequestPopup = () => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 z-[10000] flex justify-center">
      <div className="w-full max-w-[640px] rounded-t-[30px] py-4 px-[18px] flex flex-col gap-4 bg-[#Ffff] absolute bottom-0 h-[320px]">
        <div className="w-full h-10 pb-[6px] flex  justify-between">
          <div className="w-[95px] h-[34px] flex flex-col gap-[2px]">
            <p className="leading-4 poppins text-[10.26px] text-[#1d1e1d]">
              Name
            </p>
            <p className="poppins font-bold text-[13.11px] xs:text-[12px] leading-4 text-[#1d1e1d]">
              Tola
            </p>
          </div>
          <div className="w-[95px] h-[34px] flex flex-col gap-[2px]">
            <p className="leading-4 poppins text-[10.26px] text-[#1d1e1d]">
              Price
            </p>
            <p className="poppins font-bold text-[13.11px] xs:text-[12px]  leading-4 text-[#1d1e1d]">
              N5,000
            </p>
          </div>
          <div className="w-[74px] h-[30px]  items-center flex rounded-[10px] py-1 px-2 bg-[#F8F1BA]  gap-[8px] ">
            <img className="w-4" src={moneyOutline} alt="" />
            <p className="poppins text-[13.11px] xs:text-[12px] leading-4 text-black">
              Cash
            </p>
          </div>
        </div>

        <div className="h-12 flex gap-4">
          <img className="w-3" src={fromHereToThere} alt="" />
          <div className="w-full h-12 flex justify-between">
            <div className="w-[75px] h-12 flex flex-col gap-6 ">
              <p className="w-full h-4 poppins text-[13.11px] leading-3 text-[#1d1e1d]">
                Gwagalada
              </p>
              <p className="w-full h-4 poppins text-[13.11px] leading-4 text-[#1d1e1d]">
                Kubwa
              </p>
            </div>
            <p className="poppins text-[10.26px] text-[#949494] w-fit self-end">
              1hr 10m
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-8 mt-10">
          <button className="w-full poppins h-10 justify-center rounded-[10px] bg-[#1d1e1d] py-3 px-[41px] flex text-center items-center text-white">
            Accept
          </button>
          <div className="w-full h-10 flex gap-4 sm:gap-8 justify-between">
            <button className="w-1/2 poppins justify-center h-10 rounded-[10px] border border-[#1d1e1d] text-[#1d1e1d] hover:bg-[#1d1e1d] hover:text-white py-3 flex text-center items-center">
              Counter offer
            </button>
            <button className="w-1/2 poppins justify-center h-10 rounded-[10px] border border-[#1d1e1d] text-[#1d1e1d] hover:bg-[#1d1e1d] hover:text-white py-3 flex text-center items-center">
              Decline
            </button>
          
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverRideRequestPopup;
