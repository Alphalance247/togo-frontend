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
          paragraph="Effortlessly book your rides and stay in eco-friendly modular apartments, tailored for the modern tourist, traveler, explorer and you."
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
