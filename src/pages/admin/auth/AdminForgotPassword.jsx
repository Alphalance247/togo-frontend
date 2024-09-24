import React, { useState } from 'react';
import Supporting1 from '../../../../assets/supporting2.svg';
import ResentLink from './AdminResentLink';


function ForgotPassword() {
  const [showResentLink, setShowResentLink] = useState(false);

  return (
    <div className='relative h-[1200px] w-[1024px] '>
      <main className='flex justify-center align-middle h-[600px] w-[1020px] my-[150px]'>
        <div
          className="justify-center w-[400px] py-24 px-8 h-[560px] rounded-[10px_0px_0px_10px] m-5 mr-0"
          style={{ 
            boxShadow: '-4px 4px 20px 0px rgba(177, 177, 177, 0.2), 0px -4px 20px 0px rgba(177, 177, 177, 0.2)' 
          }}
        >
          <div>
            <div className='text-3xl font-bold'>Forgot your password?</div>
            <div className='mt-2 text-lg pb-6'>
              Enter the email address associated with your account. We will send you a link to reset your password.
            </div>
          </div>
          <div className="flex flex-col mt-5">
            <label htmlFor="email" className="text-sm font-medium">Email:</label>
            <input 
              type="email" 
              id="email" 
              placeholder="name@example.com" 
              className="mt-1 p-2 border rounded-[10px] bg-[rgba(243,243,243,1)]" 
            />
          </div>
          <div>
            <button 
              className="mt-10 p-3 text-xl bg-black text-white rounded-[10px] hover:bg-black w-full"
              onClick={() => setShowResentLink(true)} // Show the popup
            >
              Send Reset Link
            </button>
          </div>
        </div>
        <div>
          <img src={Supporting1} alt="" />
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
