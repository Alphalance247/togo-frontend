import React from "react";
import {
  CustomiseRide,
  Footer,
  ForBusiness,
  Hero,
  MainLayout,
} from "./components";
import { hero } from "../../../assets";
import StoresBtn from "./components/StoresBtn";

const Passengers = () => {
  return (
    <div className="max-w-screen-lg mx-auto">
      <MainLayout>
        <Hero
          head={
            <>
              <span className="block">Get Ready To Go:</span>
              <span className="block text-secondary">
                From Anywhere You Are, To Anywhere You Want
              </span>
            </>
          }
          paragraph="Book rides from your bus stop to your destination, at exact transport fare with drivers of your choice and different prices that suits your budget."
          buttonsComponent={<StoresBtn />}
          image={{
            src: hero,
            alt: "Hero Image",
          }}
        />
        <CustomiseRide />
        <ForBusiness />
      </MainLayout>
      <Footer />
    </div>
  );
};

export default Passengers;
