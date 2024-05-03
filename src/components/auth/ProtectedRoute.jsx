/* eslint-disable react/prop-types */
import { useSelector, useDispatch } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";
import { newNotification } from "../../reducers/notificationReducer";

const ProtectedRoute = ({ children, role }) => {
  const { token, user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const location = useLocation()
  if (!token) {
    dispatch(
      newNotification({
        message: "Session timeout!",
        extraMessage: "Kindly signin again",
        type: "error",
      })
    );
    return (
      <Navigate
        to="/signin"
        state={{ from: location}}
        replace={true}
      />
    );
  } 
  if (user.user_type !== role) {
    dispatch(
      newNotification({
        message: "Unauthorized!",
        extraMessage: "",
        type: "error",
      })
    );
    return (
      <Navigate
        to="/404"
        state={{ from: location}}
        replace={true}
      />
    );
  }

  return children;
};

export default ProtectedRoute;