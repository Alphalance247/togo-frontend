import { Link } from "react-router-dom";
import { google, apple, web } from "../../../../assets";

const StoresBtn = () => {
  return (
    <div className="flex flex-wrap sm:flex-nowrap gap-4 md:gap-8 items-center">
      <Link to={'https://play.google.com/store/apps/details?id=com.ToGo.Mobility'} className="bg-gray-900 flex gap-3 p-3 text-white w-full sm:w-auto rounded-lg z-10 hover:bg-gray-800 hover:text-gray-950 hover: hover:font-semibold custom-button relative">
        <img src={google} alt="google icon" />
        <span className="flex flex-col">
          <span className="text-xs whitespace-nowrap">Download</span>
          <span className="whitespace-nowrap">From Playstore</span>
        </span>
      </Link>
      <Link to={'/'} className="bg-gray-900 flex gap-3 p-3 text-white w-full sm:w-auto rounded-lg z-10 hover:bg-gray-800 hover:text-gray-950 hover:bg-blend-darken hover:font-semibold custom-button relative">
        <img src={web} className="w-10 h-10" alt="chrome icon" />
        <span className="flex flex-col">
          <span className="text-xs whitespace-nowrap">Visit</span>
          <span className="whitespace-nowrap">Web APP</span>
        </span>
      </Link>
    </div>
  );
};

export default StoresBtn;
