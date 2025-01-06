import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { newNotification } from "../../reducers/notificationReducer.js";
import { updateUser } from "../../reducers/userReducer.js";

// import Line6 from '../../assets/Line 6.png';
// import Line7 from '../../assets/Line 7.png';
// import Google from '../../assets/google-icon-logo-svgrepo-com 1.svg';
// import Facebook from '../../assets/facebook-2-logo-svgrepo-com 1.svg';
// import Apple from '../../assets/apple-black-logo-svgrepo-com 1.svg';
import { FaRegEyeSlash } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { signin } from "../../services/authentication.js";
import { toggleLoader } from "../../reducers/loaderReducer.js";

const SignIn = () => {
  const { token, user } = useSelector((state) => state.user);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const dispatch = useDispatch();

  const navigate = useNavigate();
  // const userHasTokenRef = useRef(false);

  useEffect(() => {
    console.log("token: ", token)
    if (token) {
      navigate(
        user?.user_type === "rider"
          ? "/rider/home"
          : user?.user_type === "passenger"
          ? "/passenger/home"
          : "/signin"
      );
    }
  }, [navigate]);

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };
  const togglePasswordVisibility = (e) => {
    e.preventDefault();
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSignin = async () => {
    const validationErrors = {};

    if (!email) {
      validationErrors.email = "Email is required";
    } else if (!isValidEmail(email)) {
      validationErrors.email = "Invalid email format";
    }
    if (!password) {
      validationErrors.password = "Password is required";
    }
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      dispatch(toggleLoader(true));
      // Create a form with all the neccessary fields
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);

      const response = await signin(formData);

      const userData = response.data;
      const token = response.data?.token;
      const user = response.data?.user;

      if (response.status === 201 && token) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Logged in successfully!",
            extraMessage: "",
            type: "success",
          })
        );
        const isRider = user?.user_type === "rider";
        window.localStorage.setItem("TogoUserData", JSON.stringify(userData));
        dispatch(updateUser({ token, user }));
        if (isRider) navigate(`/rider/home`);
        else navigate(`/passenger/home`);
      } else {
        // Request was successful but registration failed for some reason
        // setNotification({ message: 'Registration failed', type: 'error' });
      }
    } catch (error) {
      dispatch(toggleLoader(false));
      if (error.response) {
        if (
          error.response?.data?.error === "Email not registered" ||
          error.response?.data?.error === "Invalid password"
        ) {
          dispatch(
            newNotification({
              message: "Invalid email or password!",
              extraMessage: "Please try again or send report",
              type: "error",
            })
          );
        } else {
          dispatch(
            newNotification({
              message: "Something went wrong!",
              extraMessage: "Please try again or send report",
              type: "error",
            })
          );
        }
        console.error("Error response data:", error.response.data);
      } else if (error.request) {
        // The request was made but no response was received
        if (error.message === "Network Error") {
          dispatch(
            newNotification({
              message: "Network error!",
              extraMessage: "Please Check your internet connection",
              type: "warning",
            })
          );
          console.error(
            "Network Error: Please check your internet connection."
          );
        } else {
          console.error("Request made but no response received:", error);
          dispatch(
            newNotification({
              message: "Something went wrong!",
              extraMessage: "Please try again or send report",
              type: "error",
            })
          );
        }
      } else {
        // Something happened in setting up the request that triggered an Error
        console.error("Error setting up the request: ", error);
        dispatch(
          newNotification({
            message: "Something went wrong!",
            extraMessage: "Please try again or send report",
            type: "error",
          })
        );
      }
    }
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center mt-[1.5rem] mb-[4rem]">
        <div className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal xs:text-[1.05rem]">
          Hi, Welcome Back!👋{" "}
        </div>
        <div className="text-neutral-600 text-sm font-normal font-['Poppins'] leading-none xs:text-[0.75rem]">
          You’ve been missed!
        </div>
      </div>
      <div className="flex justify-center items-center">
        <form className="max-w-[390px] w-full  mt-4 mb-8 flex-col item-center gap-4 inline-flex ns:max-w-[410px]">
          <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
            <label className="text-stone-900 text-sm font-normal font-['Poppins'] leading-none">
              Email or Phone Number
            </label>
            <input
              className="input-email w-[100%] p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
              placeholder="  example@mail.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            {errors.email && (
              <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                {errors.email}
              </div>
            )}
          </div>

          <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
            <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
              Password{" "}
            </label>
            <div className="relative w-[100%]">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                id="password"
                name="password"
                onChange={handlePasswordChange}
                placeholder="Enter Password"
                className="input-email w-[100%] p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
              />
              <button
                className="absolute right-2 top-1/2 transform -translate-y-1/2"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
              </button>
            </div>
            {errors.password && (
              <div className="text-red-500 text-sm font-normal font-['Poppins'] leading-none">
                {errors.password}
              </div>
            )}
          </div>

          <div className="w-[90%] mx-auto flex-col justify-start items-start gap-2 flex">
            <div className="flex justify-center items-center">
              <input
                type="checkbox"
                id="checkbox"
                name="checkbox"
                className="w-4 h-4  rounded-[5px] border border-zinc-400 mr-2"
              />
              <label className="text-center text-stone-900 text-[11.11px] font-normal font-['Poppins'] leading-none">
                Keep me logged in
              </label>
            </div>
          </div>
          <div className="mt-[2rem] mb-[1.5rem] text-center text-stone-900 text-sm font-normal font-['Poppins'] leading-none">
            <Link to="/forgetpassword" className="w-[100%]">
              Forget Password?
            </Link>
          </div>
          <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
            <button
              onClick={(e) => {
                e.preventDefault();
                handleSignin();
              }}
              className="w-full mx-auto mt-[2rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal"
            >
              Login
            </button>
          </div>
        </form>
      </div>

      {/* <div className="flex justify-center items-center">
        <div className="w-[30rem] h-4 justify-center items-center gap-[18px] inline-flex">
          <img src={Line6} alt="" />
          <div className="text-stone-900 text-[9.26px] font-normal font-['Poppins'] leading-none">
            Or continue with
          </div>
          <img src={Line7} alt="" />
        </div>
      </div>
      <div className="flex mt-3 mb-[5rem] w-[25rem] items-center justify-center">
        <div className="w-[10rem] flex items-center justify-center gap-[2.5rem]">
          <div className="icon">
            <img src={Google} alt="" />
          </div>
          <div className="icon">
            <img src={Facebook} alt="" />
          </div>
          <div className="icon">
            <img src={Apple} alt="" />
          </div>
        </div>
      </div> */}

      <div className="flex items-center justify-center mt-3">
        <p className="typo">
          Don&apos;t have an account?{" "}
          <Link to="/signup/passenger" className=" text-black font-bold">
            Sign Up
          </Link>
        </p>
      </div>
    </>
  );
};
export default SignIn;
