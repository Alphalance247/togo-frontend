import { frame1 } from "../../../../assets";
import BlurFade from "./magicui/blur-fade";
import SlideFade from "./magicui/slide-fade";
import StoresBtn from "./StoresBtn";

const CustomiseRide = () => {
  return (
    <SlideFade>
      <section
        id="ride"
        className="flex-row-reverse gap-20 mb-20 md:flex md:items-center md:mb-40"
      >
        <div className="space-y-8 md:w-1/2">
          <h2 className="text-3xl font-semibold md:text-5xl">
            Offer Ride Services, Earn More Every Day With a Variety of Vehicles!
          </h2>
          <p>
            Choose your route, set different bus stops, prices and destinations
            to make rides for passengers to be more convenient.
          </p>
          <StoresBtn />
        </div>
        <div className="mt-10 md:mt-0">
          <img
            src={frame1}
            width={500}
            height={500}
            className="w-full"
            alt="Ride Booking Image"
          />
        </div>
      </section>
    </SlideFade>
  );
};

export default CustomiseRide;
