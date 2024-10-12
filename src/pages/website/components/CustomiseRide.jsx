import { frame1 } from "../../../../assets";
import StoresBtn from "./StoresBtn";

const CustomiseRide = () => {
  return (
    <section
      id="ride"
      className="md:flex gap-20 md:items-center mb-20 md:mb-40 flex-row-reverse"
    >
      <div className="md:w-1/2 space-y-8">
        <h2 className="text-3xl md:text-5xl font-semibold">
          Offer Ride Services, Earn More Every Day With a Variety of Vehicles!
        </h2>
        <p>
          Choose your route, set different bus stops, prices and destinations to
          make rides for passengers to be more convenient.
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
  );
};

export default CustomiseRide;
