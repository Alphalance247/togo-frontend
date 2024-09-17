import React from 'react';
import Envelope from '../../../../assets/envelope.png';
import Cancel from '../../../../assets/cancel.png';

function ResentLink({ onClose }) {
  return (
    <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 p-8 rounded-lg shadow-lg bg-white">
      <div className="relative">
        {/* Cancel icon positioned at the top-right corner */}
        <img 
          src={Cancel} 
          alt="Cancel" 
          className="absolute top-0 right-0 mt-2 mr-2 cursor-pointer"
          onClick={onClose} // Close the popup
        />

        {/* Envelope image centered */}
        <div className="flex justify-center mt-2">
          <img src={Envelope} alt="Envelope" />
        </div>

        {/* Text and Button */}
        <div className="text-center mt-6">
          <div className="text-3xl font-bold">Password Reset Link Sent</div>
          <div className="mt-2 text-lg pb-6">
            A password reset link has been sent to<br /> name@example.com
          </div>
        </div>
        <button 
          className="mt-5 mb-8 p-3 text-xl bg-black text-white rounded-[10px] hover:bg-black w-full"
          onClick={onClose} // Optionally close on button click
        >
          Reset Link
        </button>
      </div>
    </div>
  );
}

export default ResentLink;
