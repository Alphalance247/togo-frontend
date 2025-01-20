import success from "../../../../assets/success.png";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import failed from "../../../../assets/failed.png";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { toggleLoader } from "../../../reducers/loaderReducer";
import { newNotification } from "../../../reducers/notificationReducer";
import { tourService } from "@/services/tour";
import { Button } from "@/components/ui/button";

const PaymentSuccessUI = ({ paymentRef }) => {
  return (
    <div className="flex flex-col gap-5 poppins">
      <motion.div
        className="flex items-center justify-center bg-white rounded-full"
        animate={{ rotate: [0, 0, 30, 30, 0], scale: [1, 1, 1.05, 1.05, 1] }} // Scale animation
        transition={{ duration: 1.5, repeat: 0 }} // Animation duration and loop
      >
        <img
          className="w-[197px] h-[192px] mx-auto"
          src={success}
          alt="Success"
        />
      </motion.div>
      <div className="w-3/4 mx-auto mt-5 mb-10 text-center">
        <h2 className="mb-2 text-xl font-bold">
          You're Ready To-Go For ExploreFest.
        </h2>
        <p className="text-gray-600">Continue to view ticket</p>
      </div>
      <Link
        to={`/tour/tour_ticket/${paymentRef}`}
        className="flex flex-col items-start justify-center w-full gap-2 mx-auto"
      >
        <Button className="w-full py-6">
          View Ticket
        </Button>
      </Link>
    </div>
  );
};

const PaymentFailedUI = () => {
  return (
    <div className="flex flex-col gap-20 poppins">
      <motion.div
        className="flex items-center justify-center bg-white rounded-full"
        animate={{ scale: [1, 1, 1.5, 1.5, 1] }} // Scale animation
        transition={{ duration: 1.5, repeat: 0 }} // Animation duration and loop
      >
        <img className="w-[90px] h-[90px] mx-auto" src={failed} alt="Failed" />
      </motion.div>
      <div className="flex flex-col text-center text-[#1d1e1d] gap-4">
        <p className="font-bold">Payment Failed</p>
        <p className="text-[13.33px]">Kindly try again</p>
      </div>
      {/* <Link
        to={`/passenger/payment/${tripId}/?price=${tripPrice}`}
        className="flex flex-col items-start justify-center w-full gap-2 mx-auto"
      >
        <button className="w-full mx-auto mt-[1rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal">
          Retry
        </button>
      </Link> */}
    </div>
  );
};

const TourPaymentStatus = () => {
  const dispatch = useDispatch();
  const [ui, setUi] = useState("loading");

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  const query = useQuery();
  const ref = query.get("trxref");
  console.log({ ref });

  useEffect(() => {
    const getPaymentStatus = async () => {
      dispatch(toggleLoader(true));
      try {
        const response = await tourService.confirmPaymentStatus(ref);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          setUi("success");
        } else if (response.status === 404) {
          console.log({ response });
        } else {
          setUi("failed");
        }
      } catch (error) {
        dispatch(toggleLoader(false));
        setUi("failed");
        dispatch(
          newNotification({
            message: "Something went wrong!",
            extraMessage: "Please try again or send report",
            type: "error",
          })
        );
        console.error(error);
      }
    };

    getPaymentStatus();
  }, [ref]);
  return (
    <div className="max-w-[390px] w-[90%] mx-auto flex justify-center">
      <div className="w-full mt-24">
        {ui === "success" && <PaymentSuccessUI paymentRef={ref} />}
        {ui === "failed" && <PaymentFailedUI />}
      </div>
    </div>
  );
};

export default TourPaymentStatus;
