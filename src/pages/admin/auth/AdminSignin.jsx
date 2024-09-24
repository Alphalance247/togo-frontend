import React from 'react';
import Layer from "../../../../assets/Layer.png";
import Supporting from '../../../../assets/supporting.svg';
import Eye from '../../../../assets/eye-slash.png';
import { Link } from 'react-router-dom'; 

function SignIn() {
  return (
    <div>
      <main className="flex h-[1024px] w-[1420px]">
        <div 
          className="flex-1 h-[570px] w-[500px] flex flex-col bg-white p-12 mb-[200px] mt-[200px] ml-[150px] mr-[100px] rounded-t-lg shadow-lg" 
          style={{ 
            boxShadow: '-4px 4px 20px 0px rgba(177, 177, 177, 0.2), 0px -4px 20px 0px rgba(177, 177, 177, 0.2)' 
          }}
        >
          <div>
            <div className=''><img src={Layer} alt="" /></div>
            <h2 className="text-3xl font-bold mt-4 pt-6">Welcome</h2>
            <div className="mt-2 text-lg pb-6">Login to access your dashboard</div>
            <div className="mt-4 space-y-4">
              <div className="flex flex-col">
                <label htmlFor="email" className="text-sm font-medium">Email:</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="name@example.com" 
                  className="mt-1 p-2 border rounded-[10px] bg-[rgba(243,243,243,1)]" 
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="password" className="text-sm font-medium">Password:</label>
                <div className="relative flex items-center">
                  <input 
                    type="password" 
                    id="password" 
                    placeholder="Enter your password" 
                    className="mt-1 p-2 pr-10 border rounded-[10px] bg-[rgba(243,243,243,1)] w-full" 
                  />
                  <img 
                    src={Eye} 
                    alt="" 
                    className="absolute right-3" 
                  />
                </div>
              </div>
              <Link to={"/admin/forgot-password"} className='flex justify-end text-sm font-medium'>Forgot Password?</Link>
              <div>
                <button 
                  className="mt-4 p-2 bg-black text-white rounded-[10px] hover:bg-black w-full" 
                  style={{ gap: '10px' }} 
                >
                  Login
                </button>
              </div>
            </div>
          </div>
        </div>
        <div>
          <img src={Supporting} alt="" />
        </div>
      </main>
    </div>
  );
}

export default SignIn;
