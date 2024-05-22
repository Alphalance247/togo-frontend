import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

const Loader = () => {
  const [isVisible, setIsVisible] = useState(false);
  const loader = useSelector((state) => state.loader);

  useEffect(() => {
    if (loader) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [loader]);

  return (
    <div>
      {isVisible && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-5 z-[99999999]">
          <div className="relative w-[5rem] h-[5rem] bg-black rounded-full flex justify-center items-center">
            <motion.div
              className="w-[3rem] h-[3rem]  bg-white rounded-full flex justify-center items-center"
              animate={{ scale: [1, 1.1, 1] }} // Scale animation
              transition={{ duration: 0.6, repeat: Infinity }} // Animation duration and loop
            >
              <svg
                className="w-[1.5rem] h-[1.5rem]"
                xmlns="http://www.w3.org/2000/svg"
                width="54"
                height="76"
                viewBox="0 0 54 76"
                fill="none"
              >
                <g clipPath="url(#clip0_342_1511)">
                  <path
                    d="M42.9714 0H32.2285V10.7429H42.9714V0Z"
                    fill="#1E1E1E"
                  />
                  <path
                    d="M32.2285 10.7427H21.4856V21.4855H32.2285V10.7427Z"
                    fill="#1E1E1E"
                  />
                  <path
                    d="M10.7429 10.7427H0V21.4855H10.7429V10.7427Z"
                    fill="#1E1E1E"
                  />
                  <path
                    d="M53.7143 10.7427H42.9714V21.4855H53.7143V10.7427Z"
                    fill="#1E1E1E"
                  />
                  <path
                    d="M21.4858 21.4858H10.7429V64.4573H21.4858V21.4858Z"
                    fill="#1E1E1E"
                  />
                  <path
                    d="M42.9714 32.2285H32.2285V42.9714H42.9714V32.2285Z"
                    fill="#1E1E1E"
                  />
                  <path
                    d="M42.9713 64.457H21.4856V75.1999H42.9713V64.457Z"
                    fill="#1E1E1E"
                  />
                  <path
                    d="M53.7143 42.9717H42.9714V64.4574H53.7143V42.9717Z"
                    fill="#1E1E1E"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_342_1511">
                    <rect width="53.7143" height="75.2" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Loader;
