import { Link, useNavigate } from "react-router-dom";
import success from "../../../assets/success.png";
import failed from "../../../assets/failed.png";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import {
  confirmPaymentStatus,
  cancelOrder,
  retryPayment,
} from "../../services/passenger";
import { toggleLoader } from "../../reducers/loaderReducer";
import { newNotification } from "../../reducers/notificationReducer";

const PaymentSuccessUI = ({ paymentRef }) => {
  localStorage.removeItem("tripTransactionInfo");
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(
      newNotification({
        message: "Payment success",
        type: "success",
      })
    );
  }, []);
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
        to={`/passenger/ride_ticket/${paymentRef}`}
        className="w-full mx-auto flex-col justify-center items-start gap-2 flex"
      >
        <button className="w-full mx-auto mt-[1rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal">
          View Ride ticket
        </button>
      </Link>
    </div>
  );
};

const PaymentFailedUI = ({ paymentRef, orderId, tripId }) => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(
      newNotification({
        message: "Payment Failed",
        type: "error",
      })
    );
  }, []);

  const navigate = useNavigate();
  const storedTripTransactionInfo = localStorage.getItem("tripTransactionInfo");
  

  const handleRetry = async () => {
    dispatch(toggleLoader(true));
    try {
      const response = await retryPayment(token, tripId, paymentRef);
      if (response.status === 200) {
        dispatch(
          newNotification({
            message: "Please wait...",
            extraMessage: "You're being redirected to the payment page.",
            type: "success",
          })
        );
        window.location.href = response.data.data.authorization_url;
      }
    } catch (error) {
      console.error(error);
      dispatch(
        newNotification({
          message: "Failed to retry payment",
          extraMessage: "Please try again or contact support",
          type: "error",
        })
      );
    } finally {
      dispatch(toggleLoader(false));
    }
  };

  // const handleCancel = () => {
  //   localStorage.removeItem("tripTransactionInfo");
  //   navigate("/passenger/home");
  // };

  const handleCancel = async () => {
    dispatch(toggleLoader(true));
    try {
      const response = await cancelOrder(token, orderId);
      if (response.status === 200) {
        dispatch(
          newNotification({
            message: "Order cancelled successfully",
            type: "success",
          })
        );
        localStorage.removeItem("tripTransactionInfo");
        navigate("/passenger/home");
      }
    } catch (error) {
      console.error(error);
      // if (error.response.data.detail)
      dispatch(
        newNotification({
          message: "Failed to cancel order",
          extraMessage: "Please try again or contact support",
          type: "error",
        })
      );
    } finally {
      dispatch(toggleLoader(false));
    }
  };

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

      {/* window.location.href = tripPaymentUrl */}
      {/* <Link
        to={`/passenger/payment/${tripId}/?price=${tripPrice}`}
        className="w-full mx-auto flex-col justify-center items-start gap-2 flex"
      >
        <button className="w-full mx-auto mt-[1rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal">
          Retry
        </button>
      </Link> */}
      <div className="flex flex-col gap-4">
        <button
          onClick={handleRetry}
          className="w-full mx-auto px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal"
        >
          Retry
        </button>

        <button
          onClick={handleCancel}
          className="w-full mx-auto px-4 py-3 border border-stone-900 rounded-[10px] text-stone-900 hover:border-red-400 text-base font-medium font-['Poppins'] leading-normal hover:bg-red-400 hover:text-white"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

const ConfirmPaymentStatus = () => {
  const { token } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [ui, setUi] = useState("loading");

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  const query = useQuery();
  const ref = query.get("trxref");
  const orderId = query.get("orderId");
  const tripId = query.get("tripId");

  useEffect(() => {
    const getPaymentStatus = async () => {
      dispatch(toggleLoader(true));
      try {
        const response = await confirmPaymentStatus(token, ref);
        const paymentData = response.data.data;
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          if (response.data.status === true) {
            if (paymentData.status === "success") {
              setUi("success");
            } else {
              setUi("failed");
            }
          } else {
            setUi("failed");
          }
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
  }, [token, ref]);
  return (
    <div className="max-w-[390px] w-[90%] mx-auto flex justify-center">
      <div className="mt-24 w-full">
        {ui === "success" && <PaymentSuccessUI paymentRef={ref} />}
        {ui === "failed" && (
          <PaymentFailedUI paymentRef={ref} orderId={orderId} tripId={tripId} />
        )}
      </div>
    </div>
  );
};

export default ConfirmPaymentStatus;
