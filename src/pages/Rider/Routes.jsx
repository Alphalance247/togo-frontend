/* eslint-disable react/prop-types */
import NavigateBack from "./NavigateBack";
import Schedule from "./Schedule";
import { FaArrowRightLong } from "react-icons/fa6";
import arrowDown from "../../../assets/rider-arrow-down.png";
// import { useState } from "react";
import { useEffect, useState, useRef } from "react";
import TimePicker from "../../components/TimePicker.jsx";
import { getRouteDetails, updateRouteDetails } from "../../services/rider";
import { newNotification } from "../../reducers/notificationReducer";
import { useSelector, useDispatch } from "react-redux";
import { toggleLoader } from "../../reducers/loaderReducer";

const Routes = ({ previousRoute }) => {
  const { token } = useSelector((state) => state.user);
  const [showModal, setShowModal] = useState(false);
  const [routeFrom, setRouteFrom] = useState("");
  const [routeTo, setRouteTo] = useState("");
  const [busStop, setBusStop] = useState("");
  const [startTime, setStartTime] = useState("09:00 AM");
  const [endTime, setEndTime] = useState("04:00 PM");
  const [schedule, setSchedule] = useState([]);
  const [tripDurationHour, setTripDurationHour] = useState(0);
  const [tripDurationMins, setTripDurationMins] = useState(0);
  const [price, setPrice] = useState(0.0);

  const [pickerValue, setPickerValue] = useState({
    hour: "09",
    minute: "00",
    format: "AM",
  });

  console.log(schedule)

  const [clickedTimeValue, setClickedTimeValue] = useState("");
  const [isClickedDays, setIsClickedDays] = useState({
    0: false,
    1: false,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
    allDaysToggled: false,
  });
  const dispatch = useDispatch();
  const toggleRef = useRef();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        dispatch(toggleLoader(true));
        const response = await getRouteDetails(token);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          const routesData = response.data;

          setRouteFrom(routesData?.route_from);
          setRouteTo(routesData?.route_to);
          setBusStop(routesData?.bus_stop);
          setPrice(Number(routesData?.rider_price));

          const tripDuration = routesData?.trip_duration; // This is "Xhr Ymins"
          // split the string into an array of words ["Xhr", "Ymins"]
          const durationParts = tripDuration?.split(" ");
          if (durationParts) {
            // extract the hours and minutes
            const hours = parseInt(durationParts[0]); // X
            const minutes = parseInt(durationParts[1]); // Y
            setTripDurationHour(hours);
            setTripDurationMins(minutes);
          }

          const scheduleData = routesData?.schedule;
          setSchedule(scheduleData?.days);
          const updatedIsClickedDays = {
            0: false,
            1: false,
            2: false,
            3: false,
            4: false,
            5: false,
            6: false,
            allDaysToggled: false,
          };

          if (scheduleData?.days.length === 7) {
            updatedIsClickedDays.allDaysToggled = true;
            if (toggleRef.current) {
              toggleRef.current.click();
            }
          } else {
            scheduleData?.days.forEach((day) => {
              updatedIsClickedDays[day] = true;
            });
            if (isClickedDays.allDaysToggled) toggleRef.current.click();
          }

          setIsClickedDays(updatedIsClickedDays);

          setStartTime(scheduleData?.start_time);
          setEndTime(scheduleData?.end_time);
        }
      } catch (error) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Failed to fetch route details",
            extraMessage: error.message,
            type: "error",
          })
        );
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // const updateToggleRef = () => {
  //   if (!isClickedDays.allDaysToggled) toggleRef.current.click();
  // };

  const updateShowModal = (value) => {
    setShowModal(value);
  };

  const updateIsClickedDays = (value) => {
    setIsClickedDays(value);
  };

  const updateSchedule = (scheduleArray) => {
    setSchedule(scheduleArray);
  };

  const handleSaveTime = () => {
    updateShowModal(false);
    const timeString = `${pickerValue.hour}:${pickerValue.minute} ${pickerValue.format}`;
    if (clickedTimeValue === "startTime") setStartTime(timeString);
    if (clickedTimeValue === "endTime") setEndTime(timeString);
  };

  const handlePickTime = (timeString, clickedTimeString) => {
    // console.log(timeString)
    // const [time, format] = timeString.split(" ");
    // const [hour, minute] = time.split(":");

    // // Convert hour to padded format if it's less than 10
    // const paddedHour = hour.padStart(2, "0");
    // const paddedMinute = minute.padStart(2, "0");

    // // Store them in an object
    // const timeObject = {
    //   hour: paddedHour,
    //   minute: paddedMinute,
    //   format: format,
    // };

    // Set the time object to the picker value
    // setPickerValue(timeObject);
    setClickedTimeValue(clickedTimeString);
    setShowModal(true);
  };

  const validateForm = () => {
    if (!routeFrom || !routeTo || !busStop || !price || schedule.length === 0) {
      dispatch(
        newNotification({
          message: "Please fill in all the route details",
          type: "error",
        })
      );
      return false;
    }
    if (
      (tripDurationHour === 0 || !tripDurationHour) &&
      (tripDurationMins === 0 || !tripDurationMins)
    ) {
      dispatch(
        newNotification({
          message: "Trip duration must be greater than 0 mins",
          type: "error",
        })
      );
      return false;
    }
    if (price === 0) {
      dispatch(
        newNotification({
          message: "Price must be greater than 0",
          type: "error",
        })
      );
      return false;
    }
    return true;
  };

  const handleUpdateRoute = async () => {
    if (!validateForm()) {
      return;
    }
    try {
      dispatch(toggleLoader(true));
      const formData = new FormData();
      formData.append("route_from", routeFrom);
      formData.append("route_to", routeTo);
      formData.append("bus_stop", busStop);
      formData.append(
        "trip_duration",
        `${tripDurationHour}hr ${tripDurationMins}mins`
      );
      formData.append("rider_price", price);
      formData.append(
        "schedule",
        JSON.stringify({
          days: schedule,
          start_time: startTime,
          end_time: endTime,
        })
      );
      const response = await updateRouteDetails(token, formData);
      if (response.status === 200) {
        dispatch(toggleLoader(false));
        const routesData = response.data;

        setRouteFrom(routesData?.route_from);
        setRouteTo(routesData?.route_to);
        setBusStop(routesData?.bus_stop);
        setPrice(Number(routesData?.rider_price));

        const tripDuration = routesData?.trip_duration; // This is "Xhr Ymins"
        // split the string into an array of words ["Xhr", "Ymins"]
        const durationParts = tripDuration?.split(" ");
        if (durationParts) {
          // extract the hours and minutes
          const hours = parseInt(durationParts[0]); // X
          const minutes = parseInt(durationParts[1]); // Y
          setTripDurationHour(hours);
          setTripDurationMins(minutes);
        }

        const scheduleData = routesData?.schedule;
        setSchedule(scheduleData?.days);
        const updatedIsClickedDays = {
          0: false,
          1: false,
          2: false,
          3: false,
          4: false,
          5: false,
          6: false,
          allDaysToggled: false,
        };

        if (scheduleData?.days.length === 7) {
          updatedIsClickedDays.allDaysToggled = true;
          // if (isClickedDays.allDaysToggled) toggleRef.current.click();
        } else {
          scheduleData?.days.forEach((day) => {
            updatedIsClickedDays[day] = true;
          });
          if (isClickedDays.allDaysToggled) toggleRef.current.click();
        }

        setIsClickedDays(updatedIsClickedDays);

        setStartTime(scheduleData?.start_time);
        setEndTime(scheduleData?.end_time);
        dispatch(
          newNotification({
            message: "Updated route details",
            extraMessage: "",
            type: "success",
          })
        );
      }
    } catch (error) {
      dispatch(toggleLoader(false));
      dispatch(
        newNotification({
          message: "Failed to update route details",
          extraMessage: error.message,
          type: "error",
        })
      );
      console.error("Error updating route:", error);
    }
  };

  return (
    <div className="max-w-[640px] w-[90%] mx-auto pt-8 flex flex-col gap-4">
       
      <NavigateBack
        currentRoute="Routes"
        previousRoute={previousRoute}
        currentRouteWidth="full"
      />
      <div className="w-full flex flex-col gap-6">
        <div className="w-full h-[176px] flex flex-col gap-2 ">
          <p className="poppins text-[13.33px] leading-4 w-[103px] h-4 text-{#121212} ">
            Preferred Route
          </p>
          <div className="w-full h-[152px] flex flex-col gap-2">
            <input
              className="w-full poppins h-[72px] rounded-[10px] py-4 px-6 gap-2 bg-[#f3f3f3] outline-none"
              placeholder="From Gwagwalada"
              value={routeFrom}
              onChange={(e) => setRouteFrom(e.target.value)}
            />

            <input
              className="w-full poppins h-[72px] rounded-[10px] py-4 px-6 gap-2 bg-[#f3f3f3] outline-none"
              placeholder="To Minna"
              value={routeTo}
              onChange={(e) => setRouteTo(e.target.value)}
            />
          </div>
        </div>

        <div className="w-full h-16 flex flex-col gap-2">
          <p className="w-fit h-4 poppins text-[13.33px] leading-4 text-[#121212] ">
            Bus stop
          </p>
          <div className="w-full h-10 flex  justify-between">
            <input
              type="text"
              placeholder="Gidan Kwanu"
              className="w-full h-10 rounded-[10px] p-3 gap-[10px] bg-[#f3f3f3] outline-none "
              value={busStop}
              onChange={(e) => setBusStop(e.target.value)}
            />
          </div>
        </div>

        <div className="w-full mx-auto flex-col justify-center items-start gap-2 flex">
          <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
            Estimated Travel Time
          </label>
          <div className="flex justify-between w-full items-center gap-[1.2rem]">
            <div className="inputwrapper relative w-1/2">
              <input
                id="demoTextBox"
                type="number"
                className="w-[100%] no-spinner h-10 p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
                value={tripDurationHour}
                onChange={(e) => setTripDurationHour(e.target.value)}
              />
              <p
                className="absolute right-2 top-[20%]  text-zinc-300"
                src={arrowDown}
                alt=""
              >
                Hour
              </p>
            </div>
            <FaArrowRightLong className="w-6 h-6 text-zinc-300" />
            <div className="inputwrapper relative w-1/2">
              <input
                id="demoTextBox"
                type="number"
                className="w-[100%] no-spinner h-10 p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
                value={tripDurationMins}
                onChange={(e) => setTripDurationMins(e.target.value)}
              />
              <p
                className="absolute right-2 top-[20%]  text-zinc-300"
                src={arrowDown}
                alt=""
              >
                Mins
              </p>
            </div>
          </div>
        </div>

        <div className="w-full h-16 flex flex-col gap-2">
          <p className="w-fit h-4 poppins text-[13.33px] leading-4 text-[#121212] ">
            Price (Naira)
          </p>
          <div className="w-full h-10 flex  justify-between">
            <input
              type="number"
              placeholder="600"
              className="w-full no-spinner h-10 rounded-[10px] p-3 gap-[10px] bg-[#f3f3f3] outline-none "
              value={price}
              step="0.01"
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
        </div>

        <div className="w-full">
          <Schedule
            updateSchedule={updateSchedule}
            isClickedDays={isClickedDays}
            updateIsClickedDays={updateIsClickedDays}
            toggleRef={toggleRef}
          />
        </div>

        <div className="w-full mx-auto flex-col justify-center items-start gap-2 flex">
          <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
            Work Time
          </label>
          <div className="flex justify-center items-center gap-[1.2rem] w-full">
            <div
              onClick={() => {
                handlePickTime(startTime, "startTime");
              }}
              className="inputwrapper relative cursor-pointer w-[50%]"
            >
              <input
                id="demoTextBox"
                type="text"
                className="w-[100%] h-10 p-3 xxsm:text-[14px] bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                readOnly={true}
              />
              <img
                className="absolute right-2 top-[25%] h-5 w-5 xxsm:h-4 xxsm:w-4 xxsm:top-[30%] text-zinc-300"
                src={arrowDown}
                alt=""
              />
            </div>
            <FaArrowRightLong className="w-6 h-6 text-zinc-300" />
            <div
              onClick={() => {
                handlePickTime(endTime, "endTime");
              }}
              className="inputwrapper relative cursor-pointer w-[50%]"
            >
              <input
                // id="demoTextBox"
                type="text"
                className="w-[100%] h-10 p-3 xxsm:text-[14px] bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                readOnly={true}
              />

              <img
                // onClick={() => updateShowModal(true)}
                className="absolute right-2 top-[25%] h-5 w-5 xxsm:h-4 xxsm:w-4 xxsm:top-[30%] text-zinc-300"
                src={arrowDown}
                alt=""
              />
            </div>
          </div>
        </div>

        <div onClick={handleUpdateRoute} className="w-full flex">
          <div className="w-full h-12 py-3 mb-4 bg-stone-900 rounded-[10px] justify-start items-start inline-flex">
            <button className="w-[100%] text-white text-base font-medium font-['Poppins'] leading-normal">
              Update
            </button>
          </div>
        </div>
      </div>
      {showModal && (
        <TimePicker
          updateShowModal={updateShowModal}
          pickerValue={pickerValue}
          setPickerValue={setPickerValue}
          handleSaveTime={handleSaveTime}
        />
      )}
    </div>
  );
};

export default Routes;
