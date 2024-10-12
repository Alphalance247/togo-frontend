import React from 'react';
import Envelope from '@assets/envelope.png';
import { FaTimes } from 'react-icons/fa'; // Use FaTimes for a more recognizable "close" icon

function ResentLink({ onClose }) {
  return (
    <div 
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="dialog-title" 
      aria-describedby="dialog-description"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
    >
      <div className="relative w-full max-w-lg p-8 bg-white rounded-lg shadow-lg">
        
        {/* Close Button positioned at the top-right corner */}
        <button 
          className="absolute p-2 text-gray-500 top-2 right-2 focus:outline-none hover:text-gray-700"
          onClick={onClose} 
          aria-label="Close reset link modal"
        >
          <FaTimes size={24} />
        </button>

        {/* Envelope image centered */}
        <div className="flex justify-center mt-2">
          <img src={Envelope} alt="Envelope Icon" className="w-20 h-20" />
        </div>

        {/* Text and Button */}
        <div className="mt-6 text-center">
          <h2 id="dialog-title" className="text-2xl font-bold md:text-3xl">Password Reset Link Sent</h2>
          <p 
            id="dialog-description" 
            className="mt-2 text-sm leading-relaxed text-gray-600 md:text-lg"
          >
            A password reset link has been sent to<br /> <strong>name@example.com</strong>
          </p>
        </div>

        {/* Reset Link Button */}
        <button 
          className="w-full px-4 py-3 mt-6 text-xl font-medium text-white bg-black rounded-lg focus:outline-none hover:bg-gray-900"
          onClick={onClose} 
        >
          Resend Link
        </button>
      </div>
    </div>
  );
}

export default ResentLink;
