import { Link } from "react-router-dom";
import { google, apple, ArrowIcon } from "../../../../assets";

const StoresBtn = () => {
  return (
    <div className="lg:w-[80%]">
      <div className="flex flex-wrap items-center gap-4 md:gap-6">
        <Link
          to={"https://play.google.com/store/apps/details?id=com.ToGo.Mobility"}
          className="relative z-10 flex w-full gap-3 p-3 text-white bg-gray-900 rounded-lg md:w-[47%] hover:bg-gray-800 hover:text-gray-950 hover:font-semibold custom-button"
        >
          <img src={google} alt="google icon" />
          <span className="flex flex-col">
            <span className="text-xs uppercase whitespace-nowrap">
              Get it on
            </span>
            <span className="text-xl whitespace-nowrap">Google Play</span>
          </span>
        </Link>
        <Link
          to={"https://apps.apple.com/us/app/to-go-mobility/id6680193427"}
          className="relative z-10 flex w-full gap-3 p-3 text-white bg-gray-900 rounded-lg md:w-[47%] hover:bg-gray-800 hover:text-gray-950 hover:bg-blend-darken hover:font-semibold custom-button"
        >
          <img src={apple} className="w-10 h-10" alt="chrome icon" />
          <span className="flex flex-col">
            <span className="text-xs whitespace-nowrap">Download on the</span>
            <span className="text-xl whitespace-nowrap">Apple Store</span>
          </span>
        </Link>
      </div>
      <Link
        to={"/"}
        className="z-10 flex items-center justify-center w-full gap-3 p-3 px-10 mt-6 text-black bg-white border-2 border-black rounded-lg group hover:bg-secondary hover:text-white hover:bg-blend-darken"
      >
        <span className="text-xl whitespace-nowrap">Get the Web App</span>
        <img src={ArrowIcon} className="w-10 h-10 group-hover:invert" alt="chrome icon" />
      </Link>
    </div>
  );
};

export default StoresBtn;
