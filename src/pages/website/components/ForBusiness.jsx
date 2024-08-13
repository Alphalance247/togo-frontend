import { frame2 } from "../../../../assets";
import StoresBtn from "./StoresBtn";

const ForBusiness = () => {
  return (
    <section id="drive-and-earn" className="md:flex gap-20 md:items-center md:mb-80">
      <div className="md:w-1/2 space-y-8">
        <h1 className="text-3xl md:text-5xl font-semibold">
          To Go For Business, Earn Via Ride-Sharing in Nigerian Cities With To
          Go.
        </h1>
        <p>
          From Lagos to Maiduguri, boost your earnings with To-Go! Partner with
          event organizers for special promotions, ensure safe rides for
          students, offer corporate travel solutions, and promote eco-friendly
          transportation. Universities, NGOs, and businesses can benefit by
          facilitating logistics and generating revenue.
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
