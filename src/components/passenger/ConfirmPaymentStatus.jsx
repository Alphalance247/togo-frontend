import { Link } from "react-router-dom";
import success from "../../../assets/success.png";
import failed from "../../../assets/failed.png";
import { motion } from "framer-motion";

const PaymentSuccessUI = () => {
    localStorage.removeItem("tripTransactionInfo");
  return (
    <div className="flex flex-col gap-20 poppins">
      <motion.div
        className="bg-white rounded-full flex justify-center items-center"
        animate={{ rotate: [0, 0, 30, 30, 0], scale: [1, 1, 1.05, 1.05, 1] }} // Scale animation
        transition={{ duration: 1.5, repeat: 0 }} // Animation duration and loop
      >
        <img
          className="w-[197px] h-[192px] mx-auto"
          src={success}
          alt="Success"
        />
      </motion.div>
      <div className="flex flex-col text-center text-[#1d1e1d] gap-4">
        <p className="font-bold">
          You&apos;re Ready <br /> To-Go
        </p>
        <p className="text-[13.33px]">Continue to view ride details</p>
      </div>
      <Link
        to={"/passenger/ride_ticket"}
        className="w-full mx-auto flex-col justify-center items-start gap-2 flex"
      >
        <button className="w-full mx-auto mt-[1rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal">
          View Ride details
        </button>
      </Link>
    </div>
  );
};

const PaymentFailedUI = () => {
  const storedTripTransactionInfo = localStorage.getItem("tripTransactionInfo");
  let tripId, tripPrice;
  if (storedTripTransactionInfo) {
    tripId = JSON.parse(storedTripTransactionInfo).tripId;
    tripPrice= JSON.parse(storedTripTransactionInfo).tripPrice;
  }
  return (
    <div className="flex flex-col gap-20 poppins">
      <motion.div
        className="bg-white rounded-full flex justify-center items-center"
        animate={{ scale: [1, 1, 1.5, 1.5, 1] }} // Scale animation
        transition={{ duration: 1.5, repeat: 0 }} // Animation duration and loop
      >
        <img className="w-[90px] h-[90px] mx-auto" src={failed} alt="Failed" />
      </motion.div>
      <div className="flex flex-col text-center text-[#1d1e1d] gap-4">
        <p className="font-bold">Payment Failed</p>
        <p className="text-[13.33px]">Kindly try again</p>
      </div>
      <Link
        to={`/passenger/payment/${tripId}/?price=${tripPrice}`}
        className="w-full mx-auto flex-col justify-center items-start gap-2 flex"
      >
        <button className="w-full mx-auto mt-[1rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal">
          Retry
        </button>
      </Link>
    </div>
  );
};

const ConfirmPaymentStatus = () => {
  // 1. in a useEffect call the confirm payment api
  // 2. if payment success, display the payment success ui
  // 3. else if payment fail, display payment failed UI
  return (
    <div className="max-w-[390px] w-[90%] mx-auto flex justify-center">
      <div className="mt-24 w-full">
        <PaymentFailedUI />
      </div>
    </div>
  );
};

export default ConfirmPaymentStatus;
