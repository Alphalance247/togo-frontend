import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { newNotification } from '../../reducers/notificationReducer.js';
import { useNavigate } from 'react-router-dom';
import { isValidEmail } from '../../utils.js';
import { forgetPassword } from '../../services/authentication.js';
import { toggleLoader } from '../../reducers/loaderReducer.js';

const ForgetPassword = () => {
  const [email, setEmail] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleSendLink = async () => {
    try {
      // Create a form with all the neccessary fields
      const formData = new FormData();
      formData.append('email', email);

      if (!email || !isValidEmail(email)) {
        dispatch(
          newNotification({
            message: 'Invalid Email',
            extraMessage: 'Please enter a valid email',
            type: 'warning',
          })
        );
        return;
      }

      dispatch(toggleLoader(true));

      const response = await forgetPassword(formData)

      const userId = response.data?.user_id;

      if (response.status === 200 && userId) {
        dispatch(toggleLoader(false));
        dispatch(
          newNotification({
            message: 'Verification code sent!',
            extraMessage: 'Kindly check your email',
            type: 'success',
          })
        );
        navigate(`/forgetpassword/verifyOtp/${userId}`);
      } else {
        // Request was successful but registration failed for some reason
      }
    } catch (error) {
      dispatch(toggleLoader(false));
      if (error.response) {
        if (error.response.status === 404) {
          dispatch(
            newNotification({
              message: 'Email not registered!',
              extraMessage: '',
              type: 'warning',
            })
          );
        } else {
          dispatch(
            newNotification({
              message: 'Something went wrong!',
              extraMessage: 'Please try again or send report',
              type: 'error',
            })
          );
          console.error('Error response data:', error.response.data);
        }
      } else if (error.request) {
        if (error.message === 'Network Error') {
          dispatch(
            newNotification({
              message: 'Network error!',
              extraMessage: 'Please Check your internet connection',
              type: 'warning',
            })
          );
          console.error(
            'Network Error: Please check your internet connection.'
          );
        } else {
          console.error('Request made but no response received:', error);
          dispatch(
            newNotification({
              message: 'Something went wrong!',
              extraMessage: 'Please try again or send report',
              type: 'error',
            })
          );
        }
      } else {
        // Something happened in setting up the request that triggered an Error
        console.error('Error setting up the request:', error.message);
        dispatch(
          newNotification({
            message: 'Something went wrong!',
            extraMessage: 'Please try again or send report',
            type: 'error',
          })
        );
      }
    }
  };
  return (
    <>
      <div className="text-neutral-900 text-xl font-bold font-['Poppins'] leading-normal flex justify-center items-center mt-[1.5rem] mb-[2rem] xs:text-[1.05rem] ">
        Forget Password
      </div>

      <div className="flex justify-center items-center">
        <div className="max-w-[390px] w-full  mt-4 mb-8 flex-col item-center gap-4 inline-flex ns:max-w-[410px]">
          <div className="ml-[1.6rem] text-stone-900 text-sm font-normal font-['Poppins'] leading-none xs:text-[0.75rem]">
            A link would be sent to your registered email
          </div>
          <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
            <label className="text-neutral-900 text-sm font-normal font-['Poppins'] leading-none">
              Email
            </label>
            <input
              className="input-email w-[100%] p-3 bg-zinc-100 rounded-[10px] justify-start items-center gap-2.5 inline-flex outline-none"
              placeholder="example@mail.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
            />
          </div>
          <div className="w-[90%] mx-auto flex-col justify-center items-start gap-2 flex">
            <button
              onClick={handleSendLink}
              className="w-full mx-auto mt-[2rem] px-4 py-3 bg-stone-900 rounded-[10px] text-white text-base font-medium font-['Poppins'] leading-normal"
            >
              Send Code
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ForgetPassword;
