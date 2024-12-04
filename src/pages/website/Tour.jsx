import React from "react";
import { Footer, Hero, MainLayout } from "./components";
import ArrowButton from "./components/ArrowButton";
import { TourHero } from "../../../assets";

const Tour = () => {
  return (
    <div className="max-w-screen-lg mx-auto">
      <MainLayout>
        <Hero
          head={
            <>
              <span className="block text-secondary">Tour</span>
              <span className="block">Made Accessible With Tour By To-Go.</span>
            </>
          }
          paragraph="With To Go, you get assured reliable ride services for your events. From concerts to hangouts, we connect eveent attendees to their destinations with ease, convenience, and affordability."
          buttonsComponent={<ArrowButton title="Register  Event, Get Rides" />}
          image={{
            src: TourHero,
            alt: "Hero Image",
          }}
        />
      </MainLayout>
      <Footer />
    </div>
  );
};

export default Tour;
