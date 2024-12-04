import React from "react";
import { Footer, Hero, MainLayout } from "./components";
import ArrowButton from "./components/ArrowButton";
import { EarnHero } from "../../../assets";
import StoresBtn from "./components/StoresBtn";

const DriveAndEarn = () => {
  return (
    <div className="max-w-screen-lg mx-auto">
      <MainLayout>
        <Hero
          head={
            <>
              <span className="block">Provide Rides To</span>
              <span className="block text-secondary">Passengers</span>
              <span className="block">In Nigeria</span>
            </>
          }
          paragraph="Whether you provide rides for inter state, inter city, estates and streets, To Go lets you design rides that fit everyone's needs, set up different bus stops and routes to ensure you earn as much."
          buttonsComponent={<StoresBtn />}
          image={{
            src: EarnHero,
            alt: "Hero Image",
          }}
        />
      </MainLayout>
      <Footer />
    </div>
  );
};

export default DriveAndEarn;
