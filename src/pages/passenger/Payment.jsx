import Card from "../../../assets/card.svg";
import Tag from "../../../assets/tag.svg";
import UserCard from "../../../assets/Frame 200.png";
import Money from "../../../assets/money.svg";
import NavigateBack from "../../components/NavigateBack";
import { useLocation, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { newNotification } from "../../reducers/notificationReducer";
import {
  paymentMethod,
  rideRequestPaymentMethod,
} from "../../services/passenger";
import { toggleLoader } from "../../reducers/loaderReducer";
import { trackEvent } from "../../metaPixel";

const Payment = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.user);

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  const query = useQuery();
  const price = query.get("price");
  const tripId = query.get("tripId");
  const rideRequestId = query.get("rideRequestId");
  const riderId = query.get("riderId");

  const handleWalletClick = () => {
    dispatch(
      newNotification({
        message: "Please use card payment.",
        extraMessage: "Wallet payment is not available yet.",
        type: "warning",
      })
    );
  };

  const handleCardClick = async () => {
    const formData = new FormData();
    formData.append("payment_method", "Card");
    dispatch(toggleLoader(true));



    try {
      const response = tripId
        ? await paymentMethod(token, tripId, formData)
        : await rideRequestPaymentMethod(token, rideRequestId, {
            rider_id: riderId,
            payment_method: "Card",
          });
      if (response.status === 200 || response.status === 201) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Please wait...",
            extraMessage: "You're being redirected to the payment page.",
            type: "success",
          })
        );
        trackEvent("ButtonClick", { buttonName: "Redirected to payment page" });
        console.log(`response.data: ${JSON.stringify(response.data)}`);
        rideRequestId ? window.location.href = response.data.payment.data.authorization_url :  window.location.href = response.data.data.authorization_url
        // window.open(response.data.data.authorization_url, '_blank', 'noopener,noreferrer');
      }
    } catch (error) {
      console.error(error);
      dispatch(toggleLoader(false));
      dispatch(
        newNotification({
          message: "Something went wrong!",
          extraMessage: "Please try again or send report",
          type: "error",
        })
      );
    }
  };
  return (
    <div className="max-w-[640px] w-[90%] mx-auto pt-4 flex flex-col gap-4">
      <div className="w-full -ml-4">
        <NavigateBack
          currentRoute="Payment Method"
          previousRoute={`proceed_to_pay/${tripId}`}
        />
      </div>
      <div className="relative w-full">
        <img src={UserCard} className="w-full mt-4" alt="" />
        <div className="w-1/2 bg-[#F3F3F3] rounded-lg h-[80px] sm:h-[108px] flex justify-center items-center absolute top-1/3 right-[25%]">
          <p className="font-bold poppins text-[39.81px] xs:text-xl absolute">
            N{price}
          </p>
        </div>
      </div>

      <div className="mt-[1.5rem] flex justify-between items-center">
        <div
          onClick={handleCardClick}
          className="w-[45%] cursor-pointer h-10 px-[51px] py-3 bg-zinc-100 rounded-[10px] justify-center items-center gap-2 flex"
        >
          <img src={Card} alt="" />
          <h1 className="grow shrink basis-0 text-black text-sm font-normal font-['Poppins'] leading-none">
            Card
          </h1>
        </div>
        <div
          onClick={handleWalletClick}
          className="w-[45%] cursor-pointer h-10 px-[51px] py-3 bg-zinc-100 rounded-[10px] justify-center items-center gap-2 flex"
        >
          <img src={Money} alt="" />
          <h1 className="grow shrink basis-0 text-black text-sm font-normal font-['Poppins'] leading-none">
            Wallet
          </h1>
        </div>
      </div>
      <div className="flex w-full flex-col items-start justify-center mt-[1.5rem]">
        <h1 className="text-neutral-900 text-base font-semibold font-['Poppins'] leading-normal">
          Promotion
        </h1>
        <div className="w-full cursor-pointer h-[3rem] rounded-[10px] justify-start items-center  bg-zinc-100 text-stone-900 gap-[13px] flex">
          <div className="w-5 h-5   justify-center items-center flex">
            <img src={Tag} className="w-5 h-5 ml-[1rem] relative" />
          </div>
          <input
            className="input-email outline-none cursor-pointer  bg-zinc-100 text-stone-900 text-sm font-normal font-['Poppins'] leading-none"
            placeholder="Enter Promo code"
            readOnly
          />
        </div>
      </div>
    </div>
  );
};

export default Payment;
