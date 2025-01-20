import React, { useEffect } from "react";
import { Footer, Hero, MainLayout } from "./components";
import { TourHero } from "../../../assets";
import { AnimatedText } from "./components/magicui";
import { Benefits, CoreFeatures } from "./components";
import { Link } from "react-router-dom";
import { ArrowIcon } from "../../../assets";
import { useDispatch, useSelector } from "react-redux";
import { fetchTours } from "@/reducers/tourBookingSlice";

const Tour = () => {
  const dispatch = useDispatch();
  const { status, tours } = useSelector((state) => state.booking);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTours()); // Prefetch data when on the /tour page
    }
  }, [status, dispatch]);

  console.log(status);
  console.log(tours)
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
          buttonsComponent={
            <Link
              to="/register-tour"
              title="Secure Your Experience Today"
              className="z-10 flex hover:bg-gold-500 hover:text-white items-center justify-center w-full gap-3 p-3 px-10 mt-6 text-black bg-white border-2 border-black rounded-lg md:w-[90%] hover:bg-blend-darken"
            >
              <span className={`font-bold text-xl whitespace-nowrap`}>
                🎟️ Secure Your Experience Today
              </span>
              <img src={ArrowIcon} className="w-10 h-10" alt="chrome icon" />
            </Link>
          }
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
            title="Secure Your Experience Today"
            to="/register-tour"
            className="block w-full px-5 py-4 text-base font-semibold text-white transition-colors rounded-lg bg-zinc-900 hover:bg-zinc-800 sm:px-8 sm:text-lg md:w-fit"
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
