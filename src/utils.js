import { useEffect } from "react";
import axios from "axios";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import calendar from "dayjs/plugin/calendar";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { newNotification } from "./reducers/notificationReducer";
import { updateUser } from "./reducers/userReducer";
import { adminApi } from "./services/admin";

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
  window.localStorage.removeItem("TogoUserData");
  dispatch(updateUser({ token: "", user: "" }));
  if (typeof navigate === "function") navigate(redirectTo, { replace: true });
};

const SESSION_EXPIRED_MESSAGES = [
  "Token is invalid or expired",
  "Given token not valid for any token type",
];

const getRequestToken = (error) => {
  const headers = error?.config?.headers || {};
  const authorization = headers.Authorization || headers.authorization || "";
  const match = /^Bearer\s+(\S+)$/i.exec(`${authorization}`);
  const requestToken = match ? match[1] : "";

  return requestToken && requestToken !== "undefined" && requestToken !== "null"
    ? requestToken
    : "";
};

export const isSessionExpiredError = (error) => {
  if (error?.response?.status !== 401) return false;

  const data = error.response?.data;
  const message = data?.messages?.[0]?.message;

  if (
    data?.code === "token_not_valid" ||
    SESSION_EXPIRED_MESSAGES.includes(data?.detail) ||
    SESSION_EXPIRED_MESSAGES.includes(message)
  ) {
    return true;
  }

 
  return Boolean(getRequestToken(error));
};

export const useHttpErrorInterceptor = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const handleResponseError = (error) => {
      if (isSessionExpiredError(error)) {
        const isAdminPage = window.location.pathname.startsWith("/admin");

        signout(
          navigate,
          dispatch,
          true,
          isAdminPage ? "/admin/signin" : "/signin"
        );
      }

      return Promise.reject(error);
    };

    
    const registered = [axios, adminApi].map((instance) => ({
      instance,
      interceptorId: instance.interceptors.response.use(
        (response) => response,
        handleResponseError
      ),
    }));

    return () => {
      registered.forEach(({ instance, interceptorId }) =>
        instance.interceptors.response.eject(interceptorId)
      );
    };
  }, [navigate, dispatch]);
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

export const canViewPassengerAnalytics = (user) => {
  if (!user) return false;
  if (user.is_staff || user.is_superuser) return true;
  if (user.user_type !== "partner") return false;
  const partnerTypes = user.partner_types || [];
  // Mirror backend IsAdminOrGovernmentPartner / is_government_scoped:
  // government partner, or any non-transportation (e.g. legacy/other) partner.
  return (
    partnerTypes.includes("government") ||
    !partnerTypes.includes("transportation")
  );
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