import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import moneyOutline from "../../../assets/rider-money.png";
import fromHereToThere from "../../../assets/from-here-to-there.png";
import { toggleLoader } from "@/reducers/loaderReducer";
import { newNotification } from "@/reducers/notificationReducer";
import { rideRequestCounterOffer } from "@/services/rider";

const DriverCounterOfferPopup = ({
  rideRequestId,
  passengerName,
  price,
  pickupLocation,
  destination,
  timestamp,
  onClose,
}) => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.user);
  const [formData, setFormData] = useState({
    min_price: "",
    max_price: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async () => {
    if (!formData.min_price || !formData.max_price) {
      dispatch(
        newNotification({
          message: "Please fill both minimum and maximum offer fields",
          extraMessage: "",
          type: "warning",
        })
      );
      return;
    }

    if (Number(formData.min_price) > Number(formData.max_price)) {
      dispatch(
        newNotification({
          message: "Minimum offer cannot be greater than maximum offer",
          extraMessage: "",
          type: "warning",
        })
      );
      return;
    }

    try {
      dispatch(toggleLoader(true));
      const response = await rideRequestCounterOffer(
        token,
        rideRequestId,
        formData
      );

      if (response.status === 201) {
        dispatch(
          newNotification({
            message: "Counter offer sent successfully",
            extraMessage: "",
            type: "success",
          })
        );
        onClose();
      }
    } catch (error) {
      console.error("Error sending counter offer:", error);
      dispatch(
        newNotification({
          message: "Failed to send counter offer",
          extraMessage: error.message,
          type: "error",
        })
      );
    } finally {
      dispatch(toggleLoader(false));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 z-[100000] flex justify-center">
      <div className="w-full max-w-[640px] rounded-t-[30px] py-4 px-[18px] flex flex-col gap-4 bg-[#Ffff] absolute bottom-0 h-[400px] animate-slide-up">
        <h2 className="font-bold">Counter Offer</h2>
        <div className="w-full h-10 pb-[6px] flex gap-4 justify-between">
          <div className=" h-[34px] flex flex-col gap-[2px]">
            <p className="leading-4 poppins text-[10.26px] text-[#1d1e1d]">
              Name
            </p>
            <p className="poppins font-bold text-[13.11px] xs:text-[12px] leading-4 text-[#1d1e1d]">
              {passengerName}
            </p>
          </div>
          <div className="w-[95px] h-[34px] flex flex-col gap-[2px]">
            <p className="leading-4 poppins text-[10.26px] text-[#1d1e1d]">
              Initial Offer
            </p>
            <p className="poppins font-bold text-[13.11px] xs:text-[12px]  leading-4 text-[#1d1e1d]">
              N{price}
            </p>
          </div>
          <div className="w-[74px] h-[30px]  items-center flex rounded-[10px] py-1 px-2 bg-[#F8F1BA]  gap-[4px] ">
            <img className="w-4" src={moneyOutline} alt="" />
            <p className="poppins text-[13.11px] xs:text-[12px] leading-4 text-black">
              Cash
            </p>
          </div>
        </div>

        <div className="h-12 flex gap-4">
          <img className="w-3 h-full" src={fromHereToThere} alt="" />
          <div className="w-full h-12 flex justify-between">
            <div className="w-[60%] h-12 flex flex-col gap-6 ">
              <p className="w-full h-4 poppins text-[13.11px] leading-3 text-[#1d1e1d] truncate">
                {pickupLocation}
              </p>
              <p className="w-full h-4 poppins text-[13.11px] leading-4 text-[#1d1e1d] truncate">
                {destination}
              </p>
            </div>
            <p className="poppins text-[10.26px] text-[#949494] w-fit self-end">
              {/* {timestamp} */}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-8 mt-10">
          <div>
            <h3 className="mb-4 font-bold">Counter Offer</h3>
            <div className="w-full h-10 flex gap-4 sm:gap-8 justify-between">
              <div className="w-1/2">
                <h4 className="text-[#545654] text-sm font-medium">
                  Minimum Offer
                </h4>
                <div className="relative">
                  <span className="absolute left-3 top-[22%] font-bold">N</span>
                  <input
                    name="min_price"
                    value={formData.min_price}
                    onChange={handleChange}
                    type="text"
                    placeholder="500"
                    className="w-full poppins h-10 rounded-[10px] border border-[#1d1e1d] text-[#1d1e1d] py-3 px-6"
                  />
                </div>
              </div>

              <div className="w-1/2">
                <h4 className="text-[#545654] text-sm font-medium">
                  Maximum Offer
                </h4>
                <div className="relative">
                  <span className="absolute left-3 top-[22%] font-bold">N</span>
                  <input
                    name="max_price"
                    value={formData.max_price}
                    onChange={handleChange}
                    type="text"
                    placeholder="1000"
                    className="w-full poppins h-10 rounded-[10px] border border-[#1d1e1d] text-[#1d1e1d] py-3 px-6"
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            disabled={!formData.min_price || !formData.max_price}
            onClick={handleSubmit}
            className="w-full poppins h-10 disabled:bg-opacity-50 justify-center rounded-[10px] bg-[#1d1e1d] py-3 px-[41px] flex text-center items-center text-white"
          >
            Send Counter Offer
          </button>
        </div>
      </div>
    </div>
  );
};

export default DriverCounterOfferPopup;
