import React from 'react';
import Supporting1 from '../../../../assets/supporting1.svg';
import Eye from '../../../../assets/eye-slash.png';


function ResetPassword() {
  return (
    <div className='h-[1200px] w-[1024px]'>
      <main className='flex justify-center items-center h-[600px] w-[1020px] my-[150px]'>
        <div 
          className="justify-center w-[400px] py-24 px-8 h-[560px] rounded-[10px_0px_0px_10px] m-5 mr-0" 
          style={{ 
            boxShadow: '-4px 4px 20px 0px rgba(177, 177, 177, 0.2), 0px -4px 20px 0px rgba(177, 177, 177, 0.2)' 
          }}
        >
          <div>
            <div className='text-3xl font-bold'>Reset your password</div>
            <div className='mt-2 text-lg pb-6'>Enter your new password below.</div>
          </div>
          
          <div className="flex flex-col mt-5">
            <label htmlFor="new-password" className="text-sm font-medium">New Password</label>
            <div className="relative flex items-center">
              <input 
                type="password" 
                id="new-password" 
                placeholder="Enter Password" 
                className="mt-1 p-2 pr-10 border rounded-[10px] bg-[rgba(243,243,243,1)] w-full" 
              />
              <img 
                src={Eye} 
                alt="" 
                className="absolute right-3" 
              />
            </div>
          </div>

          <div className="flex flex-col mt-5">
            <label htmlFor="confirm-password" className="text-sm font-medium">Confirm Password</label>
            <div className="relative flex items-center">
              <input 
                type="password" 
                id="confirm-password" 
                placeholder="Re-enter Password" 
                className="mt-1 p-2 pr-10 border rounded-[10px] bg-[rgba(243,243,243,1)] w-full" 
              />
              <img 
                src={Eye} 
                alt="" 
                className="absolute right-3" 
              />
            </div>
          </div>
          
          <div>
            <button 
              className="mt-10 p-3 text-xl bg-black text-white rounded-[10px] w-full" 
            >
              Reset Password
            </button>
          </div>
        </div>
        
        <div>
          <img src={Supporting1} alt="" />
        </div>
      </main>
    </div>
  );
}

export default ResetPassword;
