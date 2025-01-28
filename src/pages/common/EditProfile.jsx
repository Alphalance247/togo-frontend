import { useState, useEffect } from "react";
import { FaRegEyeSlash, FaPlusCircle } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";

import NavigateBack from "../Rider/NavigateBack";
import {
  getUserDetails,
  updateUserDetails,
} from "../../services/authentication";
import { useSelector, useDispatch } from "react-redux";
import { newNotification } from "../../reducers/notificationReducer";
import { isValidEmail, isValidPassword, isValidPhoneNumber } from "../../utils";
import { updateUser } from "../../reducers/userReducer";
import { toggleLoader } from "../../reducers/loaderReducer";
// eslint-disable-next-line react/prop-types
const EditProfile = ({role}) => {
  const { token } = useSelector((state) => state.user);
  const [userPic, setUserPic] = useState(null);
  const [userPicFile, setUserPicFile] = useState(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        dispatch(toggleLoader(true));
        const response = await getUserDetails(token);
        if (response.status === 200) {
          dispatch(toggleLoader(false));
          const userData = response.data;

          setUserPic(userData?.user_picture);
          setFirstName(userData?.first_name);
          setLastName(userData?.last_name);
          setEmail(userData?.email);
          setPhoneNumber(userData?.phone_no);

          // setPassword(userData?.password);
        }
      } catch (error) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: "Failed to fetch user details",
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

  const validateForm = () => {
    if (!firstName || !lastName || !userPic || !email || !phoneNumber) {
      console.log({
        firstName,
        lastName,
        userPic,
        password,
        email,
        phoneNumber,
      });
      dispatch(
        newNotification({
          message: "Please fill in all the user details",
          extraMessage: "But Password is optional",
          type: "error",
        })
      );
      return false;
    }
    if (!isValidEmail(email)) {
      dispatch(
        newNotification({
          message: "Enter a valid email address",
          type: "error",
        })
      );
      return false;
    }
    if (!isValidPhoneNumber(phoneNumber)) {
      dispatch(
        newNotification({
          message: "Enter a valid phone number",
          type: "error",
        })
      );
      return false;
    }
    if (password && !isValidPassword(password)) {
      dispatch(
        newNotification({
          message: "Enter a valid password",
          extraMessage: "",
          type: "error",
        })
      );
      return false;
    }
    return true;
  };

  const handleUpdateUser = async () => {
    if (!validateForm()) {
      return;
    }
    try {
      dispatch(toggleLoader(true));
      const formData = new FormData();
      if (userPicFile) formData.append("user_picture", userPicFile);
      formData.append("first_name", firstName);
      formData.append("last_name", lastName);
      formData.append("email", email);
      formData.append("phone_no", phoneNumber);
      formData.append("password", password);

      const response = await updateUserDetails(token, formData);
      if (response.status === 200) {
        dispatch(toggleLoader(false));
        const userData = response.data;
        setUserPic(userData?.user_picture);
        setFirstName(userData?.first_name);
        setLastName(userData?.last_name);
        setEmail(userData?.email);
        setPhoneNumber(userData?.phone_no);
        setPassword(userData?.password);

        const { token, user } = JSON.parse(
          window.localStorage.getItem("TogoUserData")
        );

        const newUpdatedUser = {
          token,
          user: {
            ...user,
            first_name: userData?.first_name,
            last_name: userData?.last_name,
            email: userData?.email,
            phone_no: userData?.phone_no,
            user_picture: userData?.user_picture,
          },
        };

        window.localStorage.setItem(
          "TogoUserData",
          JSON.stringify(newUpdatedUser)
        );

        dispatch(
          updateUser({ token: newUpdatedUser.token, user: newUpdatedUser.user })
        );

        dispatch(
          newNotification({
            message: "Updated sucessfully!",
            extraMessage: "",
            type: "success",
          })
        );
      }
    } catch (error) {
      dispatch(toggleLoader(false));
      dispatch(
        newNotification({
          message: "Failed to update user details",
          extraMessage: error.message,
          type: "error",
        })
      );
      console.error("Error updating user details:", error);
    }
  };

  const togglePasswordVisibility = (e) => {
    e.preventDefault();
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setUserPicFile(file);
    const reader = new FileReader();

    reader.onloadend = () => {
      setUserPic(reader.result);
      console.log(reader.result);
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handlePictureClick = () => {
    document.getElementById("userPicInput").click();
  };

  return (
    <div className="max-w-[640px] w-[90%] mx-auto pt-8 flex flex-col gap-4">
       
      <div className=" w-full ">
        <NavigateBack
          currentRoute="Edit Profile"
          previousRoute={"settings"}
          currentRouteWidth=""
          role={role}
        />
      </div>
      <div className="w-full h-[544px] flex flex-col gap-6">
        <div className="h-[112px] flex flex-col gap-2 mx-auto self-center items-center mt-4 ">
          <div className="relative">
            <img className="w-20 h-20 rounded-full object-cover object-center" src={userPic} alt="" />
            <FaPlusCircle
              className="absolute right-[2px] bottom-1 cursor-pointer"
              onClick={handlePictureClick}
            />
            <input
              id="userPicInput"
              type="file"
              accept="image/*"
              className="hidden"
              // style={{ display: "none" }}
              onChange={handleFileChange}
            />
          </div>

          <p className="poppins leading-6 text-center w-full font-semibold text-[#121212] text-[14.33px]">
            {`${firstName} ${lastName}`}
          </p>
        </div>
        {/* Horizontal Line */}
        <div className="w-full border-b border-[#dddddd]"></div>
        <form className="w-full h-[384px] flex flex-col gap-4">
          <div className="w-full h-16 flex flex-col gap-2">
            <label className="poppins text-[13.33px] leading-4 text-[#949494]">
              First Name
            </label>
            <input
              placeholder="John"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full h-10 rounded-[10px] p-3 bg-[#F3F3F3] outline-none "
              type="text"
            />
          </div>
          <div className="w-full h-16 flex flex-col gap-2">
            <label className="poppins text-[13.33px] leading-4 text-[#949494]">
              Last Name
            </label>
            <input
              placeholder="Champion"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full h-10 rounded-[10px] p-3 bg-[#F3F3F3] outline-none "
              type="text"
            />
          </div>
          <div className="w-full h-16 flex flex-col gap-2">
            <label className="poppins text-[13.33px] leading-4 text-[#949494]">
              Email
            </label>
            <input
              placeholder="johnchampion@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-10 rounded-[10px] p-3 bg-[#F3F3F3] outline-none "
              type="email"
            />
          </div>
          <div className="w-full h-16 flex flex-col gap-2">
            <label className="poppins text-[13.33px] leading-4 text-[#949494]">
              Phone Number
            </label>
            <input
              placeholder="+234 000 345 6789"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full no-spinner h-10 rounded-[10px] p-3 bg-[#F3F3F3] outline-none"
              type="number"
            />
          </div>
          <label className="poppins text-[13.33px] leading-4 text-[#949494] -mb-2">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-10 rounded-[10px] p-3 bg-[#F3F3F3] outline-none"
            />
            <button
              className="absolute right-2 top-1/2 transform -translate-y-1/2"
              onClick={togglePasswordVisibility}
            >
              {showPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
            </button>
          </div>
          {password && !isValidPassword(password) && (
            <p className="text-[12px] -mt-4 text-red-400">
              Password must contain at least 8 characters, one uppercase, one
              lowercase, one number and one special character
            </p>
          )}
          <div
            onClick={handleUpdateUser}
            className=" w-full mx-auto flex items-center justify-center"
          >
            <button
              onClick={(e) => e.preventDefault()}
              className=" w-full h-12 py-3 mb-4 bg-stone-900 rounded-[10px] flex justify-center items-center text-white text-base font-medium font-['Poppins'] leading-normal"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
