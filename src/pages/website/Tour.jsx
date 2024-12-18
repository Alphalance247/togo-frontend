import React from "react";
import { Footer, Hero, MainLayout } from "./components";
import ArrowButton from "./components/ArrowButton";
import { TourHero } from "../../../assets";
import { AnimatedText } from "./components/magicui";

const Tour = () => {
const textList = [
  "Tour",
  "Conferences",
  "Adventure",
  "Modular Apartment",
  "Shortlets"
];
  return (
    <div className="max-w-screen-lg mx-auto">
      <MainLayout>
        <Hero
          head={
            <>
              <AnimatedText textList={textList} interval={3000} />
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
