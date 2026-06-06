import React from "react";
import { Footer, Hero, MainLayout } from "./components";
import { AboutHero } from "../../../assets";
import ArrowButton from "./components/ArrowButton";
import { AnimatedText } from "./components/magicui";
import { EventAttendees, EventLogistics } from "./components";

const Events = () => {
  const textList = [
    "Conferences",
    "Trade Shows",
    "Weddings",
    "Corporate Meetings",
    "Tours",
    "Art Exhibitions",
    "Festivals",
    "Tech Events",
  ];

  return (
    <div className="max-w-screen-lg mx-auto">
      <MainLayout>
        <Hero
          animateCircle
          head={
            <>
              <span className="block">A Seamless Rides for Every Event -</span>
              <AnimatedText textList={textList} interval={3000} />
              <span className="block">In Nigeria</span>
            </>
          }
          paragraph="With To Go, you get assured reliable ride services for your events. From concerts to hangouts, we connect events attendees to their destinations with ease, convenience, and affordability."
          buttonsComponent={<ArrowButton title="Register  Event, Get Rides" link={"https://wa.me/message/RYV4SUA2AFILN1"} />}
          image={{
            src: AboutHero,
            alt: "Hero Image",
          }}
        />
        <EventAttendees />
      </MainLayout>
      <EventLogistics />
      <Footer />
    </div>
  );
};

export default Events;
