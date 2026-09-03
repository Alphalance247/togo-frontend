import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { forgotAuthImage } from '@assets';
import ResentLink from './components/AdminResentLink';
import { forgotPassword } from "@/services/admin";
import { ForgetPasswordSchema } from '@/schemas/admin/authSchema';

function ForgotPassword() {
  const [showResentLink, setShowResentLink] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Form setup with react-hook-form and yup for validation
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(ForgetPasswordSchema),
  });

  // Form submit handler
  const onSubmit = async (data) => {
    setLoading(true);
    setErrorMessage("");
    try {
      await forgotPassword(data.email);
      setShowResentLink(true);
    } catch (error) {
      setErrorMessage(error.message || "Failed to send reset link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='relative flex flex-col items-center justify-center min-h-screen p-4 md:p-10'>
      <main className='flex flex-col md:flex-row justify-center items-center align-middle w-full md:w-[1020px]'>
        <div
          className="bg-white flex flex-col justify-center h-full w-full md:w-[400px] py-12 px-8 md:h-[560px] rounded-t-lg md:rounded-l-lg shadow-md"
          style={{ boxShadow: '-4px 4px 20px 0px rgba(177, 177, 177, 0.2)' }}
        >
          <div>
            <h2 className='text-2xl font-bold md:text-3xl'>Forgot your password?</h2>
            <p className='pb-6 mt-2 text-md md:text-lg'>
              Enter the email address associated with your account. We will send you a link to reset your password.
            </p>
          </div>
          
          {/* Form starts here */}
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col">
              <label htmlFor="email" className="text-sm font-medium">Email:</label>
              <input 
                type="email" 
                id="email" 
                placeholder="name@example.com" 
                {...register('email')}
                className={`mt-1 p-2 border rounded-[10px] bg-[rgba(243,243,243,1)] focus:outline-none focus:ring-2 ${
                  errors.email ? 'border-red-500' : ''
                }`}
              />
              {errors.email && <span className="mt-1 text-sm text-red-500">{errors.email.message}</span>}
            </div>

            {errorMessage && (
              <p className="mt-3 text-sm text-red-500">{errorMessage}</p>
            )}
            <button 
              type="submit"
              disabled={loading}
              className="mt-10 p-3 text-lg bg-black text-white rounded-[10px] hover:bg-gray-900 w-full disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        </div>

        {/* Supporting image section */}
        <div className="items-center justify-center hidden mt-5 ml-5 md:flex md:mt-0">
          <img src={forgotAuthImage} alt="Supporting visual" className="h-auto max-w-full" />
        </div>
      </main>

      {/* Conditionally render the ResentLink component */}
      {showResentLink && (
        <ResentLink onClose={() => setShowResentLink(false)} />
      )}
    </div>
  );
}

export default ForgotPassword;
