import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { resetAuthImage } from '@assets';
import { FaRegEyeSlash } from 'react-icons/fa';
import { IoEyeOutline } from 'react-icons/io5';
import { resetPasswordSchema } from '@/schemas/admin/authSchema';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { resetPassword } from '@/services/admin';

function ResetPassword() {
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(resetPasswordSchema),
  });
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    if (!token) {
      setErrorMessage("This reset link is missing or invalid.");
      return;
    }
    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");
    try {
      await resetPassword(token, data.newPassword);
      setSuccessMessage("Password reset successful. You can now sign in.");
      setTimeout(() => navigate("/admin/signin"), 1500);
    } catch (error) {
      setErrorMessage(error.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='w-full h-full'>
      <main className='flex items-center justify-center min-h-screen px-4 md:px-0'>
        <div 
          className="w-full max-w-md px-8 py-12 bg-white rounded-lg shadow-lg"
          style={{
            boxShadow: '-4px 4px 20px rgba(177, 177, 177, 0.2), 0px -4px 20px rgba(177, 177, 177, 0.2)',
          }}
        >
          <div>
            <h2 className='text-2xl font-bold text-center md:text-3xl'>Reset your password</h2>
            <p className='mt-2 text-center text-gray-600'>Enter your new password below.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            {/* New Password */}
            <div>
              <label htmlFor="new-password" className="text-sm font-medium">New Password</label>
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  id="new-password"
                  className={`mt-1 p-2 pr-10 w-full border rounded-lg ${errors.newPassword ? 'border-red-500' : 'border-gray-300'}`}
                  {...register('newPassword')}
                  placeholder="Enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute transform -translate-y-1/2 right-3 top-1/2"
                >
                  {showNewPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
                </button>
                {errors.newPassword && <p className="text-sm text-red-500">{errors.newPassword.message}</p>}
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirm-password" className="text-sm font-medium">Confirm Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirm-password"
                  className={`mt-1 p-2 pr-10 w-full border rounded-lg ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'}`}
                  {...register('confirmPassword')}
                  placeholder="Re-enter password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute transform -translate-y-1/2 right-3 top-1/2"
                >
                  {showConfirmPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
                </button>
                {errors.confirmPassword && <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>}
              </div>
            </div>

            {errorMessage && (
              <p className="mt-3 text-sm text-red-500">{errorMessage}</p>
            )}
            {successMessage && (
              <p className="mt-3 text-sm text-green-600">{successMessage}</p>
            )}
            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full p-3 mt-4 text-white bg-black rounded-lg hover:bg-gray-900 disabled:opacity-60"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        </div>

        {/* Image Section */}
        <div className="hidden ml-6 md:flex">
          <img src={resetAuthImage} alt="Supporting visual" className="max-h-full" />
        </div>
      </main>
    </div>
  );
}

export default ResetPassword;
