import NavigateBack from "../../components/NavigateBack";
import Avatar2 from "../../../assets/Ellipse2.png";
import Star from "../../../assets/star2.svg";
import Car from "../../../assets/Motor-car.png";
import blackCheckBox from "../../../assets/black-checkbox.png";
import lightCheckBox from "../../../assets/light-checkbox.png";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { newNotification } from "../../reducers/notificationReducer";
import { confirmOrder } from "../../services/passenger";
import { toggleLoader } from "../../reducers/loaderReducer";
import { trackEvent } from "../../metaPixel";
const SelectedRide = () => {
  const trips = useSelector((state) => state.trips);
  const { token, user } = useSelector((state) => state.user);
  const { userId } = useParams();
  const dispatch = useDispatch();
  const selectedRider = trips.find((trip) => trip.id === Number(userId));
  const [landmarks, setLandmarks] = useState([]);
  const [isClicked, setIsClicked] = useState([]);
  const [landmarkId, setLandmarkId] = useState("");
  const navigate = useNavigate();
  console.log(user);

  useEffect(() => {
    const newLandmarks = [
      {
        route_to: selectedRider.rider_route.route_to,
        rider_price: selectedRider.rider_route.rider_price,
        bus_stop: selectedRider.rider_route.bus_stop,
        id: "undefined",
      },
      ...selectedRider?.rider_route?.landmarks,
    ];
    setLandmarks(newLandmarks);
    setIsClicked(Array(newLandmarks.length).fill(false));
  }, []);

  const handleLandmarkClick = (id) => {
    console.log(id);
    const updated = isClicked.map((_isClick, index) => {
      if (index === id) {
        return true;
      } else {
        return false;
      }
    });
    setIsClicked(updated);
  };

  const handleConfirmOrder = async () => {
    if (!landmarkId) {
      dispatch(
        newNotification({
          message: "Select a landmark",
          extraMessage: "",
          type: "warning",
        })
      );
      return;
    }
    try {
      dispatch(toggleLoader(true));
      const formData = new FormData();
      formData.append("trip_id", selectedRider.id);
      if (landmarkId !== "undefined")
        formData.append("landmark_id", landmarkId); // landmark_id defaults to route_to according to the backend
      const response = await confirmOrder(token, formData);
      if (response.status === 201) {
        dispatch(toggleLoader(false));
        navigate("/passenger/home");
        trackEvent("ButtonClick", { buttonName: "Confirm order" });
        dispatch(
          newNotification({
            message: "Order confirmed!",
            extraMessage: "Pending approval by the rider",
            type: "success",
          })
        );
      }
    } catch (error) {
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
    <>
      <div className="bg-black h-screen mx-auto max-w-[640px]">
        <NavigateBack
          currentRoute=""
          previousRoute={"available_rides"}
          currentRouteWidth="46px"
        />
        <div className="mt-[2rem] mb-[3rem] ml-6 gap-4 flex items-center">
          <img
            className="object-cover object-center w-12 h-12 rounded-full"
            src={selectedRider?.rider.user_picture}
          />
          <div className="flex flex-col items-start justify-start gap-2">
            <h2 className="text-white text-[11.11px] font-semibold font-['Poppins'] leading-none">
              {selectedRider?.rider.first_name} {selectedRider.rider.last_name}
            </h2>
            <div className="flex justify-start items-center gap-[5px]">
              <img className="w-3 h-3 mt-[-2px]" src={Star} alt="" />
              <p className="text-white text-[11.11px] font-normal font-['Poppins'] leading-none">
                {selectedRider.rider.rider_rating | 0}
              </p>
            </div>
          </div>
        </div>

        <div className="pb-10 bg-white relative rounded-tr-[1.5rem] rounded-tl-[1.5rem] z-10 shadow-2xl">
          <div className="">
            <img
              className="w-[95px] h-[95px] rounded-xl absolute left-[254px] -top-10"
              src={selectedRider.vehicle.car_pic}
              alt=""
            />
          </div>

          <div className="pt-[2rem] pl-[1.5rem] flex flex-col gap-1">
            <h1 className="font-[700] text-[19px] font-['Poppins'] leading-normal">
              N{selectedRider.rider_route.rider_price}
            </h1>
            <div className="flex items-center gap-3">
              <p className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
                {selectedRider.vehicle.brand}
              </p>
              <p className="p-1 bg-yellow-100 rounded-[5px] text-stone-900 text-[10px] font-bold font-['Poppins'] leading-none">
                {selectedRider.vehicle.plate_no}
              </p>
            </div>
          </div>
          <div className="flex gap-3 ml-6 mt-[1.2rem] items-center">
            <div className="flex gap-[-3rem] items-center">
              <img
                className="w-[2rem] h-[2rem] rounded-full object-cover object-center"
                src={user?.user_picture}
              />
            </div>
            <p className="text-neutral-900 text-[11px] font-normal font-['Poppins'] leading-none">
              You and {selectedRider.seats_taken} other passengers from{" "}
              <span className="font-bold">
                {selectedRider.rider_route.route_from}
              </span>
            </p>
          </div>
          <div className="w-[90%] max-w-[640px] mx-auto flex flex-col justify-center items-center">
            <div className="w-full p-3 rounded-[30px] rounded-b-[10px] bg-white">
              {landmarks.map((landmark, index) => {
                return (
                  <div
                    key={index}
                    className=" mt-5 flex flex-col justify-between cursor-pointer"
                    onClick={() => {
                      handleLandmarkClick(index);
                      setLandmarkId(landmark.id);
                    }}
                  >
                    <div
                      onClick={() => {
                        handleLandmarkClick(index);
                        setLandmarkId(landmark.id);
                      }}
                      className="w-full"
                    >
                      <div className="relative">
                        <input
                          placeholder="From"
                          className="w-full h-[72px] rounded-[10px] mb-2 py-4 px-6 bg-[#f3f3f3] outline-none"
                          type="text"
                          value={landmark.route_from}
                          disabled
                        />

                        <input
                          placeholder="To"
                          className="w-full h-[72px] rounded-[10px] py-4 px-6 bg-[#f3f3f3] outline-none"
                          type="text"
                          value={landmark.route_to}
                          disabled
                        />

                        <button className="w-[77px] absolute top-1/3 right-4 px-4 py-3 bg-stone-900 rounded-[10px] text-white text-xs font-medium font-['Poppins'] leading-normal">
                          {landmark.rider_price}
                        </button>

                        <img
                          src={isClicked[index] ? blackCheckBox : lightCheckBox}
                          alt="Checkbox"
                          className="absolute right-1/2 top-[43%] w-5 h-5 "
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div
            onClick={handleConfirmOrder}
            className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex"
          >
            <button className="w-full mx-auto mt-[1rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal">
              Confirm Order
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
export default SelectedRide;

// {landmarks?.map((landmark, index) => (
//           <div key={landmark.id} className="relative">
//             <div className={`w-full flex flex-col`}>
//               <div className="relative">
//                 <input
//                   placeholder="From"
//                   className="w-full h-[72px] rounded-[10px] mb-2 py-4 px-6 bg-[#f3f3f3] outline-none"
//                   type="text"
//                   value={landmark.route_from}
//                   onChange={(e) =>
//                     handleRouteFromChange(
//                       e,
//                       landmark.id,
//                       landmark.route_to,
//                       landmark.rider_price
//                     )
//                   }
//                 />
//                 <input
//                   placeholder="To"
//                   className="w-full h-[72px] rounded-[10px] mb-2 py-4 px-6 bg-[#f3f3f3] outline-none"
//                   type="text"
//                   value={landmark.route_to}
//                   onChange={(e) =>
//                     handleRouteToChange(
//                       e,
//                       landmark.id,
//                       landmark.rider_price,
//                       landmark.route_from
//                     )
//                   }
//                   onBlur={() => {
//                     setTimeout(() => setShowSuggestions(false), 200);
//                   }}
//                 />
//                 {showSuggestions &&
//                   suggestions.length > 0 &&
//                   activeLandmarkId === landmark.id && (
//                     <div className="absolute z-50 w-full max-h-60 overflow-y-auto bg-white border border-gray-400 rounded-lg shadow-lg">
//                       {suggestions.map((suggestion, idx) => (
//                         <div
//                           key={idx}
//                           className="p-3 hover:bg-gray-100 cursor-pointer"
//                           onClick={() =>
//                             handleSuggestionClick(
//                               suggestion,
//                               landmark.id,
//                               landmark.rider_price,
//                               landmark.route_from
//                             )
//                           }
//                         >
//                           {suggestion}
//                         </div>
//                       ))}
//                     </div>
//                   )}
//               </div>
//               <input
//                 placeholder="Price"
//                 className="w-full h-10 no-spinner rounded-[10px] py-4 px-6 bg-[#f3f3f3] outline-none"
//                 type="number"
//                 value={landmark.rider_price}
//                 onChange={(e) =>
//                   handlePriceChange(
//                     e,
//                     landmark.id,
//                     landmark.route_to,
//                     landmark.route_from
//                   )
//                 }
//               />
//             </div>
//             <img
//               onClick={
//                 index === 0 && landmark.route_from && landmark.route_to && landmark.rider_price
//                   ? handleAddLandmark
//                   : () => handleRemoveLandmark(landmark.id)
//               }
//               className={`absolute right-4 ${
//                 index === 0 ? "top-1/4" : "top-1/4"
//               } cursor-pointer`}
//               src={index === 0 && landmark.route_from && landmark.route_to && landmark.rider_price ? addButton : minusButton}
//               alt=""
//             />
//           </div>
//         ))}
