import { frame1 } from "../../../../assets";
import StoresBtn from "./StoresBtn";

const CustomiseRide = () => {
  return (
    <section id="ride" className="md:flex gap-20 md:items-center mb-20 md:mb-40 flex-row-reverse">
      <div className="md:w-1/2 space-y-8">
        <h2 className="text-3xl md:text-5xl font-semibold">
          Customise Ride Booking, Provide Ride Services, Earn More Money.
        </h2>
        <p>
          Choose your preferred route, final destination and select bus stops
          along your route for a personalised travel experience. Earn more by
          picking up passengers at different bus stops, reduce wait times and
          increased convenience for every passenger.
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
