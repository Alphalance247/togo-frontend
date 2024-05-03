import AvatarMan from "../../../assets/Ellipse 2.png";
import Car from "../../../assets/smallcar.png";

const RideHistory = () => {
  return (
    <>
      <div className="flex justify-center items-center mt-[1rem]">
        <div className="w-full h-[112px] flex bg-zinc-100 p-4 rounded-[20px] justify-between items-start px-3 xs:px-1">
          <div className="self-start flex gap-4">
            <img className="w-12 h-12 rounded-full" src={AvatarMan} />
            <div className="flex flex-col gap-2">
              <div className="flex flex-col items-start gap-1">
                <h2 className="text-stone-900 text-[11.11px] font-semibold font-['Poppins'] leading-4">
                  Daniel Rasheed
                </h2>
                <div className="bg-yellow-100 rounded-[5px] h-5 flex justify-center items-center py-[2px] px-1">
                  <p className="text-stone-900 text-[7.72px] text-center font-normal font-['Poppins'] leading-none">
                    ABJ123CD
                  </p>
                </div>
              </div>
              <div className="flex gap-[36px]">
                <div className="flex flex-col justify-between gap-2">
                  <h2 className="text-neutral-400 text-[9.26px] font-normal font-['Poppins'] leading-none">
                    Pickup
                  </h2>
                  <p className=" text-stone-900 text-[9.26px] font-normal font-['Poppins'] leading-none">
                    Gwagalada
                  </p>
                </div>
                <div className="flex flex-col justify-between gap-2">
                  <h2 className=" text-neutral-400 text-[9.26px] font-normal font-['Poppins'] leading-none">
                    Destination
                  </h2>
                  <p className="text-stone-900 text-[9.26px] font-normal font-['Poppins'] leading-none">
                    Minna
                  </p>
                </div>
              </div>
            </div>
          </div>


          <div className="flex flex-col gap-4">
            <h1 className="text-neutral-900 text-[11.11px] font-semibold font-['Poppins'] leading-none">
              N 5,500
            </h1>
            <img className=" h-12" src={Car} />
          </div>
        </div>
      </div>
    </>
  );
};

export default RideHistory;
