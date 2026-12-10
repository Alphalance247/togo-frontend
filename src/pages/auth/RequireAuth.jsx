import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getHomePath, LOGIN_PATH } from "@/constants/auth";
import { useAuth } from "@/hooks/useAuth";

/**
 * Route guard for the v1 auth flow.
 *
 *   <RequireAuth allowedUserTypes={[USER_TYPES.TOUR_GUIDE]}>
 *     <TourGuideDashboard />
 *   </RequireAuth>
 *
 * Or protect a group of routes at once (no children -> renders <Outlet />):
 *
 *   <Route element={<RequireAuth allowedUserTypes={[...]} />}>
 *     <Route path="/a" element={<A />} />
 *     <Route path="/b" element={<B />} />
 *   </Route>
 *
 * - Not logged in      -> /login (and back here after login)
 * - Wrong user type    -> that user's own home page
 * - Leave out `allowedUserTypes` to allow any logged-in user.
 */
const RequireAuth = ({ children, allowedUserTypes }) => {
  const { user, isAuthenticated, isReady } = useAuth();
  const location = useLocation();

  // Wait until AuthProvider has restored the session.
  if (!isReady) return null;

  if (!isAuthenticated) {
    return <Navigate to={LOGIN_PATH} state={{ from: location }} replace />;
  }

  if (allowedUserTypes && !allowedUserTypes.includes(user?.user_type)) {
    return <Navigate to={getHomePath(user, "/404")} replace />;
  }

  return children ?? <Outlet />;
};

export default RequireAuth;
