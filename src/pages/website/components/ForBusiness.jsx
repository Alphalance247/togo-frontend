import { frame2 } from "../../../../assets";
import SlideFade from "./magicui/slide-fade";
import StoresBtn from "./StoresBtn";

const ForBusiness = () => {
  return (
    <SlideFade direction="left">
      <section
        id="drive-and-earn"
        className="gap-20 md:flex md:items-center md:mb-80"
      >
        <div className="space-y-8 md:w-1/2">
          <h1 className="text-3xl font-semibold md:text-5xl">
            Share Ride With Other Passengers Across Nigerian Cities On To - Go.
          </h1>
          <p>
            With To-Go! You can share rides with event attendees, students,
            tourists and others, to generate more revenue providing different
            ride services.
          </p>
          <StoresBtn />
        </div>
        <div className="mt-10 md:mt-0">
          <img
            src={frame2}
            width={500}
            height={500}
            className="w-full"
            alt="Ride Sharing Image"
          />
        </div>
      </section>
    </SlideFade>
  );
};

export default ForBusiness;
