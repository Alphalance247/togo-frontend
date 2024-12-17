import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginImage, logo } from '@assets';
import { FaRegEyeSlash } from 'react-icons/fa';
import { IoEyeOutline } from 'react-icons/io5';
import { Link, useNavigate } from 'react-router-dom';
import { signInSchema } from '@/schemas/admin/authSchema';
import { adminSignin } from '@/services/admin';
import { useMutation } from '@tanstack/react-query';
import { toggleLoader } from '@/reducers/loaderReducer.js';
import { newNotification } from '@/reducers/notificationReducer';
import { useDispatch } from 'react-redux';
import { updateUser } from '@/reducers/userReducer';


function SignIn() {
  const dispatch = useDispatch();
  const navigate = useNavigate()



  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(signInSchema)
  });
  const [passwordVisible, setPasswordVisible] = useState(false);

  const loginMutation = useMutation({
    mutationFn: adminSignin,
    onMutate: async () => {
      dispatch(toggleLoader(true));
    },
    onSuccess: (data) => {
      dispatch(newNotification({
        message: 'Login successful',
        extraMessage: '',
        type: 'success',
      }));
      window.localStorage.setItem(
        "TogoUserData",
        JSON.stringify(data)
      );
      dispatch(updateUser({ token: data.token, user: data.user }));
      navigate('/admin/dashboard');
    },
    onError: (error) => {
      dispatch(newNotification({
        message: error.response?.data?.message || error.message,
        type: 'error',
      }));
    },
    onSettled: () => {
      dispatch(toggleLoader(false));
    },
  });

  const onSubmit = (data) => {
    loginMutation.mutate(data);
  };

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  return (
    <div className=''>
      <main className="flex flex-col items-center justify-center min-h-screen px-5 md:flex-row md:px-0">
        {/* Form Section */}
        <div 
          className="max-w-[500px] w-full bg-white p-6 md:p-12 my-10 md:my-0 md:mx-12 rounded-t-lg shadow-lg h-fit" 
          style={{ 
            boxShadow: '-4px 4px 20px rgba(177, 177, 177, 0.2), 0px -4px 20px rgba(177, 177, 177, 0.2)' 
          }}
        >
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <img src={logo} alt="Company Logo" />
            <h2 className="pt-6 mt-2 text-2xl font-bold md:text-3xl">Welcome</h2>
            <div className="pb-6 mt-2 text-lg">Login to access your dashboard</div>

            <div className="mt-2 space-y-4">
              {/* Email Field */}
              <div className="flex flex-col">
                <label htmlFor="email" className="text-sm font-medium">Email:</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="name@example.com" 
                  className={`mt-1 p-2 border rounded-[10px] bg-gray-100 focus:outline-none focus:ring focus:ring-black ${errors.email ? 'border-red-500' : ''}`} 
                  aria-label="Email Address"
                  {...register('email')}
                />
                {errors.email && <span className="text-sm text-red-500" aria-live="polite">{errors.email.message}</span>}
              </div>

              {/* Password Field */}
              <div className="flex flex-col">
                <label htmlFor="password" className="text-sm font-medium">Password:</label>
                <div className="relative">
                  <input 
                    type={passwordVisible ? 'text' : 'password'} 
                    id="password" 
                    placeholder="Enter your password" 
                    className={`mt-1 inset-0 p-2 pr-10 border rounded-[10px] bg-gray-100 w-full focus:outline-none focus:ring focus:ring-black ${errors.password ? 'border-red-500' : ''}`} 
                    aria-label="Password"
                    {...register('password')}
                  />
                  <button 
                    type="button" 
                    onClick={togglePasswordVisibility} 
                    aria-label={passwordVisible ? "Hide Password" : "Show Password"} 
                    className="absolute inset-y-0 flex items-center justify-center right-3"
                  >
                    {passwordVisible ? <FaRegEyeSlash size={20} /> : <IoEyeOutline size={20} />}
                  </button>
                </div>
                {errors.password && <span className="text-sm text-red-500" aria-live="polite">{errors.password.message}</span>}
              </div>

              {/* Forgot Password Link */}
              <Link 
                to={"/admin/forgot-password"} 
                className='flex justify-end text-sm font-medium text-gray-900 hover:underline'
              >
                Forgot Password?
              </Link>

              {/* Login Button */}
              <button 
                type="submit" 
                className="mt-4 p-2 bg-black text-white rounded-[10px] hover:bg-gray-900 w-full" 
                aria-label="Login Button"
              >
                Login
              </button>

              {/* Form-level error message (e.g., for server-side validation) */}
              {errors.email?.type === 'manual' && (
                <div className="mt-2 text-sm text-center text-red-500" aria-live="polite">
                  {errors.email.message}
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Image Section */}
        <div className="justify-center flex-1 hidden mt-10 md:flex md:ml-10 md:mt-0">
          <img src={loginImage} alt="Supporting visual" className="h-auto max-w-full" />
        </div>
      </main>
    </div>
  );
}

export default SignIn;
