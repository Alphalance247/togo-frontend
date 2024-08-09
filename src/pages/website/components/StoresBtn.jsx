import { Link } from "react-router-dom";
import { google, apple } from "../../../../assets";

const StoresBtn = () => {
  return (
    <div className="flex gap-8 items-center">
      <Link className="bg-gray-900 flex gap-3 p-3 text-white rounded-lg z-10 hover:bg-gray-800 hover:text-gray-950 hover: hover:font-semibold custom-button relative">
        <img src={google} alt="" />
        <span className="flex flex-col">
          <span className="text-xs">GET IT ON</span>
          <span>Google Play</span>
        </span>
      </Link>
      <Link className="bg-gray-900 flex gap-3 p-3 text-white rounded-lg z-10 hover:bg-gray-800 hover:text-gray-950 hover:bg-blend-darken hover:font-semibold custom-button relative">
        <img src={apple} alt="" />
        <span className="flex flex-col">
          <span className="text-xs">Download on the</span>
          <span>Apple Store</span>
        </span>
      </Link>
    </div>
  );
};

export default StoresBtn;
