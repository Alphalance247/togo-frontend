import axios from "axios";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import calendar from "dayjs/plugin/calendar";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { newNotification } from "./reducers/notificationReducer";
import { updateUser } from "./reducers/userReducer";

export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPhoneNumber = (phoneNumber) => {
  const phoneRegex = /^\+?\d{1,3}([\s-]?\d+)+$/;
  return phoneRegex.test(phoneNumber);
};

export const isValidPassword = (password) => {
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*\W)[A-Za-z\d\W]{8,}$/;
  return passwordRegex.test(password);
};

export const isValidSeatCapactity = (seatCap) => {
  return !isNaN(seatCap);
};

export const wordMatches = (query, word) => {
  try {
    const regex = new RegExp(query, "i");
    return regex.test(word);
  } catch (error) {
    console.error(error.message);
    return false;
  }
};

export const getCurrentTime = () => {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours ? hours : 12; // Handle midnight (0 hours)
  minutes = minutes < 10 ? "0" + minutes : minutes; // Add leading zero if minutes is single digit
  const timeString = hours + ":" + minutes + " " + ampm;
  return timeString;
};

export const signout = (navigate, dispatch, message = null, redirectTo = "/signin") => {
  dispatch(
    newNotification({
      message: !message
        ? "Logged out!"
        : message === true
        ? "Session timeout!"
        : message,
      extraMessage: !message ? "" : "Kindly signin again",
      type: "warning",
    })
  );
  navigate(redirectTo);
  window.localStorage.removeItem("TogoUserData");
  dispatch(updateUser({ token: "", user: "" }));
};

export const useHttpErrorInterceptor = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const message = true;

  axios.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response && error.response.status === 401) {
        const data = error.response?.data;
        const isExpired =
          data?.detail === "Token is invalid or expired" ||
          data?.code === "token_not_valid" ||
          data?.messages?.[0]?.message === "Token is invalid or expired";

        if (isExpired) {
          const isAdminPage = window.location.pathname.startsWith("/admin");
          signout(navigate, dispatch, message, isAdminPage ? "/admin/signin" : "/signin");
        }
      }

      return Promise.reject(error);
    }
  );
};

const token = JSON.parse(window.localStorage.getItem("TogoUserData"))?.token;

export const config = {
  headers: { Authorization: `Bearer ${token}` },
};

export const getCurrentYear = () => new Date().getFullYear();

export const truncateString = (str) => {
  if (str.length > 90) {
    return str.substring(0, 87) + "...";
  }
  return str;
};

export const formatLastLogin = (timestamp) => {
  dayjs.extend(relativeTime);
  dayjs.extend(calendar);
  if (!timestamp) return "Null";

  const loginDate = dayjs(timestamp);
  const now = dayjs();

  // Check if same day
  if (loginDate.isSame(now, "day")) {
    return `Today at ${loginDate.format("h:mm A")}`;
  }

  // Check if yesterday
  if (loginDate.isSame(now.subtract(1, "day"), "day")) {
    return `Yesterday at ${loginDate.format("h:mm A")}`;
  }

  // Check if same week
  if (loginDate.isSame(now, "week")) {
    return `${loginDate.format("dddd")} at ${loginDate.format("h:mm A")}`;
  }

  // Default format for older dates
  return `${loginDate.format("YYYY-MM-DD")} at ${loginDate.format("h:mm A")}`;
};