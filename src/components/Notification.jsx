/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import NotificationCancelIcon from "../../assets/notification-cancel-icon.png";
import NotificationCheckIcon from "../../assets/notification-check-icon.png";
import NotificationErrorIcon from "../../assets/notification-error-icon.png";
import { newNotification } from "../reducers/notificationReducer";

const Notification = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { message, extraMessage, type, timeout } = useSelector(
    (state) => state.notification
  );
  const dispatch = useDispatch();

  useEffect(() => {
    if (message) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        dispatch(
          newNotification({
            message: "",
            extraMessage: "",
            type: "",
          })
        );
      }, timeout);
      return () => clearTimeout(timer);
    }
  }, [message, timeout]);

  const closeNotification = () => {
    setIsVisible(false);
    dispatch(
      newNotification({
        message: "",
        extraMessage: "",
        type: "",
      })
    );
  };

  const getIcon = () => {
    switch (type) {
      case "success":
        return NotificationCheckIcon;
      case "error":
        return NotificationErrorIcon;
      case "warning":
        return NotificationErrorIcon;
      default:
      // return <i className="fas fa-info-circle"></i>;
    }
  };

  const getStyle = () => {
    switch (type) {
      case "success":
        return "border-[#88FFC5] bg-[#EAFFF5]";
      case "error":
        return "border-[#FFCDCD] bg-[#FFEFEF]";
      case "warning":
        return "border-[#FFCDCD] bg-[#FFEFEF]";
      default:
        return "";
    }
  };

  return (
    isVisible && (
      <div
        className={`w-[90%] max-w-[390px] fixed top-4 z-[250000] py-2 pl-6 rounded-[20px] flex gap-28 border ${getStyle()} animate-in fade-in slide-in-from-top-2 duration-300`}
      >
        <div className={"flex h-auto gap-3"}>
          <img className="self-center w-6 h-6" src={getIcon()} />
          <div className={!extraMessage ? "flex gap-2 items-center": "flex flex-col gap-1 items-center"}>
            <div className={`poppins w-full font-semibold xxsm:text-[11.5px] text-[13.33px] leading-4 text-[#121212] break-words ${extraMessage && 'self-start '}`}>
              {message}
            </div>
            {extraMessage && (
              <div className="poppins self-start text-[12.11px] xxsm:text-[9.5px] leading-4 text-[#242424] h-4">
                {extraMessage}
              </div>
            )}
          </div>
        </div>
        <img
          className="absolute self-center w-8 h-8 xxsm:w-7 xxsm:h-7 xxsm:self-start right-4 xxsm:right-2 "
          src={NotificationCancelIcon}
          onClick={closeNotification}
        />
      </div>
    )
  );
};

export default Notification;
