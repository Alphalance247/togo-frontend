import axios from "axios";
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
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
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

export const signout = (navigate, dispatch, message = null) => {
  dispatch(
    newNotification({
      message: !message ? "Logged out!" : "Session timeout!",
      extraMessage: !message ? "" : "Kindly signin again",
      type: "warning",
    })
  );
  navigate("/signin");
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
      if (
        error.response &&
        error.response.status === 401 &&
        error.response?.data?.messages &&
        error.response?.data?.messages[0].message ===
          "Token is invalid or expired"
      ) {
        signout(navigate, dispatch, message);
      }

      return Promise.reject(error);
    }
  );
};

const token = JSON.parse(window.localStorage.getItem("TogoUserData"))?.token;
// console.log(`token is `,token === 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzEyNTg1ODc4LCJpYXQiOjE3MTI0OTk0NzgsImp0aSI6IjhkMjFkOTExZmYxYTQyYjE5NWNlMWViMDg2ZmI0NDFkIiwidXNlcl9pZCI6ImhheWF0c2NvZGVzKzI1QGdtYWlsLmNvbSJ9.gYmVnMg0t4C9jyjQgvq-uThmAWiHRspd0p4o5P8r4aU')

export const config = {
  headers: { Authorization: `Bearer ${token}` },
};

export const getCurrentYear = () => new Date().getFullYear();