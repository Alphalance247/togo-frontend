import React from "react";
import { FaPen, FaTrash } from "react-icons/fa";
import { Layout } from "./components";
import { useSelector } from "react-redux";
import { getPromptsNotifications } from "@/services/admin";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
function PromptCards() {
  const { token } = useSelector((state) => state.user);
  const {
    data: notifications,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => getPromptsNotifications(token),
  });
  return (
    <div>
      <Layout
        pageTitle="Prompt Cards"
        pageSubtitle="Set Up Automated and Scheduled Notifications"
      >
        <div className="p-8 bg-white w-[990px] h-[780px] poppins rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Scheduled Notifications</h2>
            <Link
              to={"/admin/prompt-cards/set-prompt"}
              className="text-yellow-500"
            >
              Set up a prompt card
            </Link>
          </div>
          <div className="flex space-x-4 mb-4">
            <button className="text-yellow-500 border-b-2 border-yellow-500">
              All
            </button>
            <button className="text-gray-500">Passengers</button>
            <button className="text-gray-500">Drivers</button>
          </div>
          <main>
            <div className="space-y-4">
              {/* Notification Items */}
              {[
                {
                  title: "Need a Ride?",
                  message:
                    "If you need a ride this late, go online now. Our drivers are ready to get you to your destination safely.",
                  time: "9pm on weekends",
                },
                {
                  title: "Time for a Break",
                  message:
                    "Hi [Passenger], you've been online for a while. Consider going offline to avoid other passengers booking a ride with you.",
                  time: "After 2 hours of inactivity",
                },
                {
                  title: "Peak Hours Alert: Go Online Now!",
                  message:
                    "Hi [Driver], it's peak hours and ride requests are high. Go online now to maximize your earnings!",
                  time: "Peak hours every weekday",
                },
                {
                  title: "Weather Alert: Ride Together",
                  message:
                    "Hi [Passenger], bad weather can make rides scarce. Consider pairing with other passengers to ensure you get a ride quickly and stay safe.",
                  time: "Significant weather changes",
                },
                {
                  title: "Weekend Rush",
                  message:
                    "Weekends are busy with high ride demand. Go online now to make the most of your weekend and boost your earnings!",
                  time: "Peak hours every weekend",
                },
              ].map((notification, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center p-4 bg-white rounded-lg w-full">
                    <div className="flex-1">
                      <h3 className="font-semibold text-[13.33px]">
                        {notification.title}
                      </h3>
                      <p className="text-gray-500 text-[11.33px]">
                        {notification.message}
                      </p>
                    </div>
                    <div className="w-[200px] text-center">
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg whitespace-nowrap text-[13.33px]">
                        {notification.time}
                      </span>
                    </div>
                    <div className="w-[100px] flex justify-end space-x-4">
                      <FaPen className="text-gray-500 cursor-pointer" />
                      <FaTrash className="text-red-500 cursor-pointer" />
                    </div>
                  </div>
                  <hr className="my-2" />
                </div>
              ))}
            </div>
          </main>
        </div>
      </Layout>
    </div>
  );
}

export default PromptCards;
