import React from 'react';
import { FaPen, FaTrash } from 'react-icons/fa';

function PromptCart() {
    return (
        <div className="p-8 bg-white w-[1100px] h-[780px] poppins rounded-lg">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Scheduled Notifications</h2>
                <button className="text-yellow-500">Set up a prompt card</button>
            </div>
            <div className="flex space-x-4 mb-4">
                <button className="text-yellow-500 border-b-2 border-yellow-500">All</button>
                <button className="text-gray-500">Passengers</button>
                <button className="text-gray-500">Drivers</button>
            </div>
            <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-white rounded-lg">
                    <div>
                        <h3 className="font-semibold text-[13.33px]">Need a Ride?</h3>
                        <p className="text-gray-500 text-[13.33px]">If you need a ride this late, go online now. Our drivers are ready to get you to your destination safely.</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg whitespace-nowrap text-[13.33px]">9pm on weekends</span>
                        <FaPen className="text-gray-500 cursor-pointer" />
                        <FaTrash className="text-red-500 cursor-pointer" />
                    </div>
                    
                </div>
                <hr />
                <div className="flex justify-between items-center  bg-white rounded-lg">
                    <div>
                        <h3 className="font-semibold text-[13.33px]">Time for a Break</h3>
                        <p className="text-gray-500 text-[13.33px]">Hi [Passenger], you've been online for a while. Consider going offline to avoid other passengers booking a ride with you.</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-[13.33px] whitespace-nowrap">After 2 hours of inactivity</span>
                        <FaPen className="text-gray-500 cursor-pointer" />
                        <FaTrash className="text-red-500 cursor-pointer" />
                    </div>
                </div>
                <hr />
                <div className="flex justify-between items-center  bg-white rounded-lg">
                    <div>
                        <h3 className="font-semibold text-[13.33px]">Peak Hours Alert: Go Online Now!</h3>
                        <p className="text-gray-500 text-[13.33px]">Hi [Driver], it's peak hours and ride requests are high. Go online now to maximize your earnings!</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg whitespace-nowrap text-[13.33px]">Peak hours every week day</span>
                        <FaPen className="text-gray-500 cursor-pointer" />
                        <FaTrash className="text-red-500 cursor-pointer" />
                    </div>
                </div>
                <hr />
                <div className="flex justify-between items-center  bg-white rounded-lg">
                    <div>
                        <h3 className="font-semibold text-[13.33px]">Weather Alert: Ride Together</h3>
                        <p className="text-gray-500 text-[13.33px]">Hi [Passenger], bad weather can make rides scarce. Consider pairing with other passengers to ensure you get a ride quickly and stay safe.</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg whitespace-nowrap text-[13.33px]">Significant weather changes</span>
                        <FaPen className="text-gray-500 cursor-pointer" />
                        <FaTrash className="text-red-500 cursor-pointer" />
                    </div>
                </div>
                <hr />
                <div className="flex justify-between items-center  bg-white rounded-lg">
                    <div>
                        <h3 className="font-semibold text-[13.33px]">Weekend Rush</h3>
                        <p className="text-gray-500 text-[13.33px]">Weekends are busy with high ride demand. Go online now to make the most of your weekend and boost your earnings!</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg whitespace-nowrap text-[13.33px]">Peak hours every weekend</span>
                        <FaPen className="text-gray-500 cursor-pointer" />
                        <FaTrash className="text-red-500 cursor-pointer" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PromptCart;
