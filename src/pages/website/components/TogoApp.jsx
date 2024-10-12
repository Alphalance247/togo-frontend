import { frame3, mockup } from "../../../../assets";
import StoresBtn from "./StoresBtn";

const TogoApp = () => {
  return (
    <section
      id="about"
      className="md:flex px-6 md:px-12 md:items-center my-20 md:max-h-[450px] rounded-3xl relative mockup"
    >
      <div className="md:w-1/2 space-y-8 pt-12 md:pt-0">
        <h1 className="text-3xl md:text-5xl font-semibold">
          Ride and Businesses Made Simple with To-Go!
        </h1>
        <p>
          Riders can now offer tour rides, while private companies can list
          their cars for additional ride services.
        </p>
        <StoresBtn />
      </div>
      <div className="mt-10 md:-mb-28 self-end z-10 hover:scale-105 duration-100">
        <img
          src={frame3}
          width={500}
          height={500}
          className="w-full"
          alt="Mockup Image"
        />
      </div>
      <div className="absolute right-0 bottom-0">
        <img src={mockup} width={700} height={500} alt="Mockup Image" />
      </div>
    </section>
  );
};

export default TogoApp;
