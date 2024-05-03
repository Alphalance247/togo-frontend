import Car from "../../../assets/Motor-car.png";
import { motion } from "framer-motion";
import { useEffect } from "react";

const SearchLoader = () => {
  // useEffect to start animation when component mounts and stop it when unmounts
  useEffect(() => {
    const intervalId = setInterval(() => {
      // Implement logic here to update state or trigger animation
    }, 1000); // Adjust the interval as needed

    return () => clearInterval(intervalId); // Clean up on unmount
  }, []);
  return (
    <>
      <div className="max-w-[390px] w-[90%] mx-auto">
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center w-screen h-screen bg-white">
          <motion.div
            className="w-[10rem] h-[10rem] bg-stone-900 rounded-full flex items-center justify-center mb-[5rem]"
            animate={{ scale: [1, 1.1, 1] }} // Scale animation
            transition={{ duration: 0.6, repeat: Infinity }} // Animation duration and loop
          >
            <img className="w-[8rem] h-[8rem]" src={Car} />
          </motion.div>
          <div className="flex flex-col gap-[1rem] ">
            <h1 className="text-center text-stone-900 text-base font-bold font-['Poppins'] leading-normal">
              Searching for a Driver
            </h1>
            <p className="w-[197px] text-center text-stone-900 text-sm font-normal font-['Poppins'] leading-normal">
              This may take few seconds
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchLoader;
