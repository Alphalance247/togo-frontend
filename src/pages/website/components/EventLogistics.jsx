import React from "react";
import event_icon from "../../../../assets/event_icon.png";
import pre_book_icon from "../../../../assets/pre_book_icon.png";
import options_icon from "../../../../assets/options_icon.png";
import calender_icon from "../../../../assets/calender_icon.png";
import { Link } from "react-router-dom";

const EventLogistics = () => {
  return (
    <div
      className="mb-16"
      style={{ backgroundColor: "rgba(253, 251, 233, 0.6)" }}
    >
      <div className="w-11/12 py-16 mx-auto font-poppins">
        <h1 className="mb-12 text-4xl font-semibold md:text-5xl">
          As an event organizer, streamline your event logistics with To-Go
        </h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
          <div className="flex flex-col items-start">
            <img width={60} height={60} src={event_icon} alt="event_icon" />
            <h2 className="mt-2 mb-1 text-lg font-bold">
              Effortless Event Registration
            </h2>
            <p className="text-gray-700">
              Easily register your event on the To-Go platform to unlock access
              to seamless transportation solutions for your attendees.
            </p>
          </div>
          <div className="flex flex-col items-start">
            <img
              width={60}
              height={60}
              src={pre_book_icon}
              alt="pre_book_icon"
            />
            <h2 className="mt-2 mb-1 text-lg font-bold">
              Pre-Book Rides for Attendees
            </h2>
            <p className="text-gray-700">
              Plan ahead by pre-booking rides to eliminate last-minute
              transportation wahala and ensure attendees arrive on time.
            </p>
          </div>
          <div className="flex flex-col items-start">
            <img width={60} height={60} src={options_icon} alt="options_icon" />
            <h2 className="mt-2 mb-1 text-lg font-bold">
              Reliable Ride Options
            </h2>
            <p className="text-gray-700">
              From bus stops to destinations, provide your attendees with
              vetted, timely, and secure rides tailored to their needs.
            </p>
          </div>
          <div className="flex flex-col items-start">
            <img
              width={60}
              height={60}
              src={calender_icon}
              alt="calender_icon"
            />
            <h2 className="mt-2 mb-1 text-lg font-bold">
              Enhanced Event Experience
            </h2>
            <p className="text-gray-700">
              Focus on your event while To-Go handles transportation, reducing
              logistical challenges and creating a worry-free experience for
              attendees.
            </p>
          </div>
        </div>
        <div className="mt-5">
          <Link
            to={"/register-events"}
            className="relative px-6 py-3 font-semibold text-white bg-black rounded custom-button"
          >
            Register your event today
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventLogistics;
