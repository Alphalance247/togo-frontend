import React from "react";
import { Footer, Hero, MainLayout } from "./components";
import { TourHero } from "../../../assets";
import { AnimatedText } from "./components/magicui";
import { Benefits, CoreFeatures } from "./components";
import { Link } from "react-router-dom";
import ArrowButton from "./components/ArrowButton";

const Tour = () => {
  const textList = [
    "Tour",
    "Adventure",
    "Modular Apartment",
    "Shortlets",
    "ExploreFest",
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
          buttonsComponent={<ArrowButton title="🎟️ Secure Your Experience Today" className="font-bold"/>}
          image={{
            src: TourHero,
            alt: "Hero Image",
          }}
        />
        <section className="container px-4 mx-auto text-center">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-4xl">
            Explore, book, and stay - all in one platform.
          </h1>
        </section>
        <CoreFeatures />
        <Benefits />
        <section className="container px-4 py-12 mx-auto text-center md:py-24">
          <Link
            to="/register-events"
            className="px-5 py-4 block w-full text-base font-semibold text-white transition-colors rounded-lg bg-zinc-900 hover:bg-zinc-800 sm:px-8 sm:text-lg md:w-fit"
          >
            Register To Tour & Vibes Today
          </Link>
        </section>
      </MainLayout>
      <Footer />
    </div>
  );
};

export default Tour;
