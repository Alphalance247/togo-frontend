import { frame2 } from "../../../../assets";
import StoresBtn from "./StoresBtn";

const ForBusiness = () => {
  return (
    <section
      id="drive-and-earn"
      className="md:flex gap-20 md:items-center md:mb-80"
    >
      <div className="md:w-1/2 space-y-8">
        <h1 className="text-3xl md:text-5xl font-semibold">
          Share Ride With Other Passengers Across Nigerian Cities On To - Go.
        </h1>
        <p>
        With To-Go! You can share rides with event attendees, students, tourists and others, to generate
        more revenue providing different ride services.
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
  );
};

export default ForBusiness;
