import { frame1 } from "../../../../assets";
import Hero from "./Hero";
import SlideFade from "./magicui/slide-fade";
import StoresBtn from "./StoresBtn";

const CustomiseRide = () => {
  return (
    <SlideFade>
      <Hero
        head="Offer Ride Services, Earn More Every Day With a Variety of Vehicles!"
        paragraph="Choose your route, set different bus stops, prices and destinations
            to make rides for passengers to be more convenient."
        buttonsComponent={<StoresBtn />}
        classNameHeading={false}
        image={{
          src: frame1,
          alt: "Ride Booking Image",
        }}
        className="md:flex-row-reverse"
      />
    </SlideFade>
  );
};

export default CustomiseRide;
