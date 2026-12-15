import { useState } from "react";
import { FaRegEyeSlash } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { useDispatch } from "react-redux";
import { Link, Navigate, useLocation } from "react-router-dom";
import { FORGOT_PASSWORD_PATH, getHomePath } from "@/constants/auth";
import { useAuth } from "@/hooks/useAuth";
import { useLogin } from "@/hooks/useQuery/auth/useLogin";
import { getApiErrorMessage } from "@/lib/api-error";
import { newNotification } from "@/reducers/notificationReducer";

const inputClass =
  "input-email w-full p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none";
const labelClass =
  "text-neutral-900 text-sm font-normal font-['Poppins'] leading-none";
const fieldClass =
  "w-[90%] mx-auto flex-col justify-center items-start gap-2 flex";

const ErrorText = ({ message }) =>
  message ? (
    <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
      {message}
    </div>
  ) : null;

/**
 * Login page for the v1 accounts (Event Organisers and Tour Guides).
 * Separate from the legacy passenger/rider `/signin` page.
 */
const Login = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { user, isAuthenticated, isReady } = useAuth();
  const loginMutation = useLogin();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [errors, setErrors] = useState({});

  // Logged in (just now, or already): go back to the page that sent the
  // user here (see RequireAuth), or to their dashboard.
  if (isReady && isAuthenticated) {
    const from = location.state?.from?.pathname;
    return <Navigate to={from || getHomePath(user)} replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loginMutation.isPending) return;

    const validationErrors = {};
    if (!identifier.trim()) {
      validationErrors.identifier = "Email or phone number is required";
    }
    if (!password) validationErrors.password = "Password is required";

    setErrors(validationErrors);
    if (Object.keys(validationErrors).length !== 0) return;

    loginMutation.mutate(
      { identifier, password },
      {
        onSuccess: () => {
          dispatch(
            newNotification({
              message: "Login successful!",
              extraMessage: "Welcome back.",
              type: "success",
            })
          );
        },
        onError: (error) => {
          dispatch(
            newNotification({
              message: "Login failed",
              extraMessage: getApiErrorMessage(error),
              type: "error",
            })
          );
        },
      }
    );
  };

  return (
    <div className="box-border">
      <div className="flex flex-col items-center justify-center mt-[1.5rem] mb-[2.5rem]">
        <div className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal xs:text-[1.05rem]">
          Hi, Welcome Back!{" "}
          <span role="img" aria-label="waving hand">
            👋
          </span>
        </div>
        <div className="mt-1 text-neutral-600 text-sm font-normal font-['Poppins'] leading-none xs:text-[0.75rem]">
          You&apos;ve been missed!
        </div>
      </div>

      <div className="flex justify-center items-center">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="max-w-[640px] w-full mb-8 flex-col item-center gap-4 inline-flex"
        >
          <div className={fieldClass}>
            <label htmlFor="login-identifier" className={labelClass}>
              Email or Phone Number
            </label>
            <input
              id="login-identifier"
              type="text"
              autoComplete="username"
              value={identifier}
              onChange={({ target }) => setIdentifier(target.value)}
              className={inputClass}
              placeholder="example@mail.com"
            />
            <ErrorText message={errors.identifier} />
          </div>

          <div className={fieldClass}>
            <label htmlFor="login-password" className={labelClass}>
              Password
            </label>
            <div className="relative w-full">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={({ target }) => setPassword(target.value)}
                className={inputClass}
                placeholder="Enter Password"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 transform -translate-y-1/2"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <IoEyeOutline /> : <FaRegEyeSlash />}
              </button>
            </div>
            <ErrorText message={errors.password} />
          </div>

          {/* UI only for now — "Keep me logged in" is not wired up yet. */}
          <div className="w-[90%] mx-auto flex items-center">
            <input
              id="login-remember"
              type="checkbox"
              checked={keepLoggedIn}
              onChange={({ target }) => setKeepLoggedIn(target.checked)}
              className="w-4 h-4 rounded-[5px] border border-zinc-400 mr-2"
            />
            <label
              htmlFor="login-remember"
              className="text-stone-900 text-[11.11px] font-normal font-['Poppins'] leading-none"
            >
              Keep me logged in
            </label>
          </div>

          <div className="mt-[1.5rem] text-center text-stone-900 text-sm font-normal font-['Poppins'] leading-none">
            <Link to={FORGOT_PASSWORD_PATH}>Forget Password?</Link>
          </div>

          <div className={fieldClass}>
            <button
              type="submit"
              disabled={loginMutation.isPending}
              className="w-full mt-[0.5rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loginMutation.isPending ? "Logging in..." : "Login"}
            </button>
          </div>
        </form>
      </div>

      <div className="flex items-center justify-center my-3">
        <p className="typo">
          Don&apos;t have an account?{" "}
          <Link
            to={
              location.state?.from?.pathname?.includes("/event-attendees/")
                ? "/signup/v1/passenger"
                : "/signup/event-organizer"
            }
            state={location.state}
            className="text-black font-bold"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
