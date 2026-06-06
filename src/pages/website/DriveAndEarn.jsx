import React from "react";
import { Footer, Hero, MainLayout } from "./components";
import { AutomobileHero, EarnHero, VehicleHero } from "../../../assets";
import StoresBtn from "./components/StoresBtn";
import { SlideFade, AnimatedText } from "./components/magicui";

const DriveAndEarn = () => {
  const textList = [
    "Passengers",
    "Students",
    "Tourists",
    "Event Attendees",
    "Workers",
    "Travellers",
    "Hangout & Others",
  ];

  const VehicleList = [
    "Okada",
    "Keke Napep",
    "Hiace Buses",
    "Coastal Bus",
    "Cars & Others",
  ];

  return (
    <div className="max-w-screen-lg mx-auto">
      <MainLayout>
        <Hero
          animateCircle
          head={
            <>
              <span className="block">Provide Rides To</span>
              <AnimatedText textList={textList} interval={3000} />
              <span className="block">In Nigeria</span>
            </>
          }
          paragraph="Whether you provide rides for inter state, inter city, estates and streets, To Go lets you design rides that fit everyone's needs, set up different bus stops and routes to ensure you earn as much."
          buttonsComponent={<StoresBtn driverLink={"https://wa.me/message/RYV4SUA2AFILN1"} isDriver={true} />}
          image={{
            src: EarnHero,
            alt: "Hero Image",
          }}
        />
        <SlideFade>
          <Hero
            head={
              <>
                <span className="block">Earn More with Vehicle Of Choice</span>
                <AnimatedText
                  textList={VehicleList}
                  interval={3000}
                  color="text-gray-400"
                />
                <span className="block">We’ve Got You Covered</span>
              </>
            }
            paragraph="No matter your state, city, or town in Nigeria, you can make as much money From bus parks to bus stops, embrace technology and stay ahead with To Go as the future of transport unfolds."
            buttonsComponent={<StoresBtn driverLink={"https://wa.me/message/RYV4SUA2AFILN1"} isDriver={true} />}
            classNameHeading={false}
            image={{
              src: VehicleHero,
              alt: "Hero Image",
            }}
            className="md:flex-row-reverse"
          />
        </SlideFade>
        <SlideFade direction="left">
          <Hero
            head="Businesses Is Made Simple with To-Go With Your Automobiles"
            paragraph="Whether you own a private car fleet company, manage bus parks, run campus shuttles, or drive your car, To Go makes it easy to offer rides and connect passengers from bus stops to destinations with ease and efficiency."
            buttonsComponent={<StoresBtn driverLink={"https://wa.me/message/RYV4SUA2AFILN1"} isDriver={true} />}
            classNameHeading={false}
            image={{
              src: AutomobileHero,
              alt: "Hero Image",
            }}
          />
        </SlideFade>
      </MainLayout>
      <Footer />
    </div>
  );
};

export default DriveAndEarn;
