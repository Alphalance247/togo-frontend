import { Link } from "react-router-dom";
import { google, apple, ArrowIcon } from "../../../../assets";
import { useState } from "react";

const StoresBtn = () => {
  const [showMessage, setShowMessage] = useState(false);

  // Disabling the playstore and apple store links
  const handleClick = (e) => {
    e.preventDefault();
    setShowMessage(true);
    setTimeout(() => {
      setShowMessage(false);
    }, 5000);
  };

  return (
    <div className="lg:w-[80%] ">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-4 md:gap-6 relative">
          <Link
            to="https://play.google.com/store/apps/details?id=com.ToGo.Mobility"
            target="_blank"
            aria-label="Download from Google Play Store"
            className="relative z-10 flex w-full gap-3 p-3 text-white bg-gray-900 rounded-lg md:w-[47%] hover:bg-gray-800 hover:text-gray-950 hover:font-semibold custom-button"
            onClick={handleClick}
          >
            <img src={google} alt="Google Play Store icon" />
            <span className="flex flex-col">
              <span className="text-xs uppercase whitespace-nowrap">
                Get it on
              </span>
              <span className="text-sm md:text-lg whitespace-nowrap lg:text-xl">
                Google Play
              </span>
            </span>
          </Link>
          <Link
            to="https://apps.apple.com/us/app/to-go-mobility/id6680193427"
            target="_blank"
            aria-label="Download from Apple Store"
            className="relative z-10 flex w-full gap-3 p-3 text-white bg-gray-900 rounded-lg md:w-[47%] hover:bg-gray-800 hover:text-gray-950 hover:bg-blend-darken hover:font-semibold custom-button"
            onClick={handleClick}
          >
            <img
              src={apple}
              className="md:w-10 md:h-10"
              alt="Apple Store icon"
            />
            <span className="flex flex-col">
              <span className="text-xs whitespace-nowrap">Download on</span>
              <span className="text-sm md:text-lg  whitespace-nowrap lg:text-xl">
                Apple Store
              </span>
            </span>
          </Link>
       
        </div>
        {showMessage && (
            <div className=" text-sm text-center text-red-500 transition-opacity duration-300 ease-in-out">
              Under maintenance, use the Web App
            </div>
          )}
      </div>

      <Link
        to="/onboarding"
        aria-label="Get the Web App"
        className="z-10 flex items-center justify-center w-full gap-3  py-3 px-10 mt-6 text-black bg-white border-2 border-black rounded-lg group hover:bg-gold-500 hover:text-white hover:bg-blend-darken"
      >
        <span className="text-base md:text-lg whitespace-nowrap lg:text-xl">
          Get the Web App
        </span>
        <img
          src={ArrowIcon}
          className=" w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 group-hover:invert"
          alt="Arrow icon"
        />
      </Link>
    </div>
  );
};

export default StoresBtn;
