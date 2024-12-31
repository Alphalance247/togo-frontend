import React from "react";
import event_icon from "../../../../assets/event_icon.png";
import pre_book_icon from "../../../../assets/pre_book_icon.png";
import options_icon from "../../../../assets/options_icon.png";
import calender_icon from "../../../../assets/calender_icon.png";

const EventLogistics = () => {
  // Event organizing content
  const organizingEventContent = [
    {
      heading: "Effortless Event Registration",
      icon: "/assets/event_icon.png",
      subhead:
        "Easily register your event on the To-Go platform to unlock access to seamless transportation solutions for your attendees.",
    },
    {
      heading: "Pre-Book Rides for Attendees",
      icon: "/assets/pre_book_icon.png",
      subhead:
        "Plan ahead by pre-booking rides to eliminate last-minute transportation wahala and ensure attendees arrive on time.",
    },
    {
      heading: "Reliable Ride Options",
      icon: "/assets/options_icon.png",
      subhead:
        "From bus stops to destinations, provide your attendees with vetted, timely, and secure rides tailored to their needs.",
    },
    {
      heading: "Enhanced Event Experience",
      icon: "/assets/calender_icon.png",
      subhead:
        "Focus on your event while To-Go handles transportation, reducing logistical challenges and creating a worry-free experience for attendees.",
    },
  ];

  return (
    <div
      className="mb-16"
      style={{ backgroundColor: "rgba(253, 251, 233, 0.6)" }}
    >
      <div className="w-11/12 py-16 mx-auto font-poppins">
        <h1 className="text-[18.5px] leading-6 mb-12 sm:text-4xl font-semibold md:text-5xl md:mb-16 md:w-[94%]">
          As an event organizer, streamline your event logistics with To-Go
        </h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-2 xmd:grid-cols-4">
          {organizingEventContent.map((items, i) => (
            <div className="flex flex-col items-start" key={i}>
              <img width={60} height={60} src={items?.icon} alt="event_icon" />
              <h2 className="mt-2 mb-1 text-lg font-bold">{items?.heading}</h2>
              <p className="text-gray-700">{items?.subhead}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 md:mt-16">
          <button className="relative block w-full px-6 py-3 font-semibold text-white bg-black  rounded-[10px] custom-button md:w-fit">
            Register your event today
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventLogistics;
