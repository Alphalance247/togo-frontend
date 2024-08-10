import { Link } from "react-router-dom";
import { google, apple } from "../../../../assets";

const StoresBtn = () => {
  return (
    <div className="flex flex-wrap sm:flex-nowrap gap-4 md:gap-8 items-center">
      <Link className="bg-gray-900 flex gap-3 p-3 text-white w-full sm:w-auto rounded-lg z-10 hover:bg-gray-800 hover:text-gray-950 hover: hover:font-semibold custom-button relative">
        <img src={google} alt="google icon" />
        <span className="flex flex-col">
          <span className="text-xs whitespace-nowrap">GET IT ON</span>
          <span className="whitespace-nowrap">Google Play</span>
        </span>
      </Link>
      <Link className="bg-gray-900 flex gap-3 p-3 text-white w-full sm:w-auto rounded-lg z-10 hover:bg-gray-800 hover:text-gray-950 hover:bg-blend-darken hover:font-semibold custom-button relative">
        <img src={apple} alt="apple-icon" />
        <span className="flex flex-col">
          <span className="text-xs whitespace-nowrap">Download on the</span>
          <span className="whitespace-nowrap">Apple Store</span>
        </span>
      </Link>
    </div>
  );
};

export default StoresBtn;
