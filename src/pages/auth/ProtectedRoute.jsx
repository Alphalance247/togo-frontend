/* eslint-disable react/prop-types */
import { useSelector, useDispatch } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";
import { newNotification } from "../../reducers/notificationReducer";
import { canViewPassengerAnalytics } from "../../utils";

const ProtectedRoute = ({ children, role, roles, governmentPartnerOnly = false }) => {
  const { token, user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const location = useLocation();

  const allowedRoles = roles || (role ? [role] : []);

  if (!token) {
    dispatch(
      newNotification({
        message: "Session timeout!",
        extraMessage: "Kindly signin again",
        type: "error",
      })
    );
    const redirectTo = allowedRoles.includes("admin") ? "/admin/signin" : "/signin";
    return (
      <Navigate
        to={redirectTo}
        state={{ from: location }}
        replace={true}
      />
    );
  }

  const userRole = user?.user_type;
  const isAllowed =
    allowedRoles.includes(userRole) ||
    (allowedRoles.includes("admin") &&
      (user?.is_staff || user?.is_superuser));

  if (!isAllowed) {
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
        state={{ from: location }}
        replace={true}
      />
    );
  }

  if (governmentPartnerOnly && user?.user_type === "partner") {
    if (!canViewPassengerAnalytics(user)) {
      dispatch(
        newNotification({
          message: "Unauthorized!",
          extraMessage: "",
          type: "error",
        })
      );
      return <Navigate to="/admin/dashboard" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
